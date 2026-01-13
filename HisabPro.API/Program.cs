using Microsoft.EntityFrameworkCore;
using HisabPro.DAL;
using HisabPro.DAL.Repositories;
using HisabPro.BAL.Services;

var builder = WebApplication.CreateBuilder(args);

// Configure Kestrel to use port from appsettings.json with HTTPS
var port = builder.Configuration.GetValue<int>("Kestrel:Port", 7002);
builder.WebHost.ConfigureKestrel(options =>
{
    options.ListenAnyIP(port, listenOptions =>
    {
        listenOptions.UseHttps();
    });
});

// Add services to the container.
builder.Services.AddControllers();

// Add CORS policy from appsettings.json
var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() 
    ?? new[] { "http://localhost:3000" };

builder.Services.AddCors(options =>
{
    options.AddPolicy("HisabProCorsPolicy", policy =>
    {
        policy.SetIsOriginAllowed(origin =>
              {
                  // Allow any localhost origin for development
                  if (origin.StartsWith("http://localhost:") || origin.StartsWith("https://localhost:"))
                      return true;
                  
                  // Check against allowed origins from appsettings
                  return allowedOrigins.Any(o => o.Equals(origin, StringComparison.OrdinalIgnoreCase));
              })
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure PostgreSQL with Entity Framework Core
builder.Services.AddDbContext<HisabProDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("HisabProDb")));




// Register Services and Repositories
builder.Services.AddScoped<HisabPro.BAL.Services.ILocationService, HisabPro.BAL.Services.LocationService>();

builder.Services.AddScoped<IAdminRepository, AdminRepository>();
builder.Services.AddScoped<IAdminService, AdminService>();
builder.Services.AddScoped<IModuleRepositories, ModuleRepositories>();
builder.Services.AddScoped<IModuleService, ModuleService>();
builder.Services.AddScoped<ISectionRepositories, SectionRepositories>();
builder.Services.AddScoped<ISectionService, SectionService>();

// Register Party services and repository
builder.Services.AddScoped<IPartyRepository, PartyRepository>();
builder.Services.AddScoped<IPartyService, PartyService>();
builder.Services.AddScoped<IMenuRepository, MenuRepository>();
builder.Services.AddScoped<IMenuService, MenuService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// CORS must come before UseHttpsRedirection
app.UseCors("HisabProCorsPolicy");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

