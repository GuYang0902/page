using Microsoft.AspNetCore.Mvc;
using MySite.Application.DTOs;
using MySite.Application.UseCases;

namespace MySite.Web.Endpoints;

/// <summary>
/// 接口层：只做协议适配（收请求、验参数、返回结果），不写业务逻辑。
/// </summary>
public static class ApiEndpoints
{
    public static void MapApiEndpoints(this WebApplication app)
    {
        app.MapGet("/api/health", () => Results.Ok(new { status = 100000, message = "ok", data = new { time = DateTime.UtcNow } }));

        app.MapPost("/api/shorten", async (
            [FromBody] CreateShortLinkRequest request,
            CreateShortLink useCase,
            IHttpContextAccessor accessor,
            CancellationToken ct) =>
        {
            try
            {
                // 部署时设 PUBLIC_BASE_URL 为公网域名（如 https://me.com），生成的短链才可被公网访问
                var configured = Environment.GetEnvironmentVariable("PUBLIC_BASE_URL");
                var baseUrl = string.IsNullOrWhiteSpace(configured)
                    ? $"{accessor.HttpContext!.Request.Scheme}://{accessor.HttpContext.Request.Host}/api"
                    : $"{configured.TrimEnd('/')}/api";
                var result = await useCase.ExecuteAsync(request, baseUrl, ct);
                return Results.Ok(new { status = 100000, message = "成功", data = result });
            }
            catch (ArgumentException ex)
            {
                return Results.BadRequest(new { status = 100001, message = ex.Message });
            }
        });

        app.MapGet("/api/{code}", async (string code, ResolveShortLink useCase, CancellationToken ct) =>
        {
            var url = await useCase.ExecuteAsync(code, ct);
            return url is null
                ? Results.NotFound(new { status = 100004, message = "短链不存在" })
                : Results.Redirect(url, permanent: false);
        });
    }
}
