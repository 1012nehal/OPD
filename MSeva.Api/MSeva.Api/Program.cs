using Microsoft.EntityFrameworkCore;
using MSeva.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

var connectionString = builder.Configuration.GetConnectionString("MedicalCommonMaster")
    ?? throw new InvalidOperationException("Missing connection string 'MedicalCommonMaster'.");

builder.Services.AddDbContext<MedicalDbContext>(options =>
    options.UseNpgsql(connectionString));

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
