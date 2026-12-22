using MySite.Application.DTOs;
using MySite.Application.Ports;
using MySite.Domain.Entities;

namespace MySite.Application.UseCases;

/// <summary>
/// 用例：创建短链。编排业务逻辑，依赖端口抽象。
/// </summary>
public sealed class CreateShortLink(IShortLinkRepository repo)
{
    public async Task<CreateShortLinkResponse> ExecuteAsync(
        CreateShortLinkRequest request, string baseUrl, CancellationToken ct = default)
    {
        if (!Uri.TryCreate(request.Url, UriKind.Absolute, out var uri) ||
            (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps))
            throw new ArgumentException("请输入合法的 http(s) 地址");

        string code;
        do { code = GenerateCode(); }
        while (await repo.CodeExistsAsync(code, ct));

        var link = new ShortLink(code, request.Url);
        await repo.AddAsync(link, ct);

        return new CreateShortLinkResponse(code, $"{baseUrl.TrimEnd('/')}/{code}", request.Url);
    }

    private static string GenerateCode()
    {
        const string chars = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        return new string(System.Security.Cryptography.RandomNumberGenerator.GetBytes(6)
            .Select(b => chars[b % chars.Length]).ToArray());
    }
}
