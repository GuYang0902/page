using Microsoft.Data.Sqlite;
using MySite.Application.Ports;
using MySite.Domain.Entities;

namespace MySite.Infrastructure.Persistence;

/// <summary>
/// 适配器：用 SQLite 实现 IShortLinkRepository 端口。
/// 换数据库只需换这个实现，业务层不受影响。
/// </summary>
public sealed class SqliteShortLinkRepository : IShortLinkRepository
{
    private readonly string _connectionString;

    public SqliteShortLinkRepository(string dbPath)
    {
        _connectionString = new SqliteConnectionStringBuilder { DataSource = dbPath }.ToString();
        Initialize();
    }

    private void Initialize()
    {
        using var conn = new SqliteConnection(_connectionString);
        conn.Open();
        using var cmd = conn.CreateCommand();
        cmd.CommandText = """
            CREATE TABLE IF NOT EXISTS ShortLinks (
                Code TEXT PRIMARY KEY,
                OriginalUrl TEXT NOT NULL,
                CreatedAt TEXT NOT NULL,
                ClickCount INTEGER NOT NULL DEFAULT 0
            );
            """;
        cmd.ExecuteNonQuery();
    }

    private SqliteConnection OpenConnection()
    {
        var conn = new SqliteConnection(_connectionString);
        conn.Open();
        return conn;
    }

    public async Task<ShortLink?> GetByCodeAsync(string code, CancellationToken ct = default)
    {
        await using var conn = OpenConnection();
        await using var cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT Code, OriginalUrl, CreatedAt, ClickCount FROM ShortLinks WHERE Code = $code";
        cmd.Parameters.AddWithValue("$code", code);
        await using var reader = await cmd.ExecuteReaderAsync(ct);
        if (!await reader.ReadAsync(ct)) return null;
        var link = new ShortLink(reader.GetString(0), reader.GetString(1), DateTime.Parse(reader.GetString(2)));
        for (int i = 0; i < reader.GetInt32(3); i++) link.RecordClick();
        return link;
    }

    public async Task AddAsync(ShortLink link, CancellationToken ct = default)
    {
        await using var conn = OpenConnection();
        await using var cmd = conn.CreateCommand();
        cmd.CommandText = "INSERT INTO ShortLinks (Code, OriginalUrl, CreatedAt, ClickCount) VALUES ($code, $url, $created, 0)";
        cmd.Parameters.AddWithValue("$code", link.Code);
        cmd.Parameters.AddWithValue("$url", link.OriginalUrl);
        cmd.Parameters.AddWithValue("$created", link.CreatedAt.ToString("O"));
        await cmd.ExecuteNonQueryAsync(ct);
    }

    public async Task<bool> CodeExistsAsync(string code, CancellationToken ct = default)
    {
        await using var conn = OpenConnection();
        await using var cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT COUNT(1) FROM ShortLinks WHERE Code = $code";
        cmd.Parameters.AddWithValue("$code", code);
        return Convert.ToInt32(await cmd.ExecuteScalarAsync(ct)) > 0;
    }

    public async Task UpdateAsync(ShortLink link, CancellationToken ct = default)
    {
        await using var conn = OpenConnection();
        await using var cmd = conn.CreateCommand();
        cmd.CommandText = "UPDATE ShortLinks SET ClickCount = $clicks WHERE Code = $code";
        cmd.Parameters.AddWithValue("$clicks", link.ClickCount);
        cmd.Parameters.AddWithValue("$code", link.Code);
        await cmd.ExecuteNonQueryAsync(ct);
    }
}
