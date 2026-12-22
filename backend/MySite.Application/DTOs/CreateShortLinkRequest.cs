namespace MySite.Application.DTOs;

public sealed record CreateShortLinkRequest(string Url);

public sealed record CreateShortLinkResponse(string Code, string ShortUrl, string OriginalUrl);
