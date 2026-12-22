namespace MySite.Domain.Entities;

/// <summary>
/// 领域实体：短链。零外部依赖，不认识数据库、不认识 HTTP。
/// </summary>
public sealed class ShortLink
{
    public string Code { get; private set; } = default!;
    public string OriginalUrl { get; private set; } = default!;
    public DateTime CreatedAt { get; private set; }
    public int ClickCount { get; private set; }

    private ShortLink() { }

    public ShortLink(string code, string originalUrl, DateTime? createdAt = null)
    {
        if (string.IsNullOrWhiteSpace(code)) throw new ArgumentException("码不能为空", nameof(code));
        if (string.IsNullOrWhiteSpace(originalUrl)) throw new ArgumentException("URL 不能为空", nameof(originalUrl));
        Code = code;
        OriginalUrl = originalUrl;
        CreatedAt = createdAt ?? DateTime.UtcNow;
    }

    public void RecordClick() => ClickCount++;
}
