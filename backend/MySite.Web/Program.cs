using MySite.Application.Ports;
using MySite.Application.UseCases;
using MySite.Infrastructure.Persistence;
using MySite.Web.Endpoints;

var builder = WebApplication.CreateBuilder(args);

// ---- 组合根：唯一的"具体类型 → 接口"绑定处 ----

// 配置：数据库路径（可通过环境变量覆盖，可调整）
var dbPath = builder.Configuration["Database:Path"]
             ?? Path.Combine(AppContext.BaseDirectory, "mysite.db");

// 端口 → 适配器：换数据库只改这一行
builder.Services.AddSingleton<IShortLinkRepository>(_ => new SqliteShortLinkRepository(dbPath));

// 用例注册
builder.Services.AddScoped<CreateShortLink>();
builder.Services.AddScoped<ResolveShortLink>();

// 开发期 CORS（生产由 nginx 同域反代，不需要）
builder.Services.AddCors(options => options.AddPolicy("dev", policy =>
    policy.WithOrigins("http://localhost:4321", "http://127.0.0.1:4321")
          .AllowAnyMethod()
          .AllowAnyHeader()));
builder.Services.AddHttpContextAccessor();

var app = builder.Build();

app.UseCors("dev");
app.MapApiEndpoints();

app.Run();
