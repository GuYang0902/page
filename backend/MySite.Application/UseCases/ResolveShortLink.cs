using MySite.Application.Ports;
using MySite.Domain.Entities;

namespace MySite.Application.UseCases;

/// <summary>
/// 用例：解析短链并记一次点击。
/// </summary>
public sealed class ResolveShortLink(IShortLinkRepository repo)
{
    public async Task<string?> ExecuteAsync(string code, CancellationToken ct = default)
    {
        var link = await repo.GetByCodeAsync(code, ct);
        if (link is null) return null;
        link.RecordClick();
        await repo.UpdateAsync(link, ct);
        return link.OriginalUrl;
    }
}
