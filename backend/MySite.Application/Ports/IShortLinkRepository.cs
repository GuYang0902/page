using MySite.Domain.Entities;

namespace MySite.Application.Ports;

/// <summary>
/// 端口：短链仓储。应用层定义接口，基础设施层实现。
/// 应用层只依赖这个抽象，不认识 SQLite。
/// </summary>
public interface IShortLinkRepository
{
    Task<ShortLink?> GetByCodeAsync(string code, CancellationToken ct = default);
    Task AddAsync(ShortLink link, CancellationToken ct = default);
    Task<bool> CodeExistsAsync(string code, CancellationToken ct = default);
    Task UpdateAsync(ShortLink link, CancellationToken ct = default);
}
