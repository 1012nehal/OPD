using Microsoft.EntityFrameworkCore;

namespace MedicalERP.Data;

public class MedicalDbContext(DbContextOptions<MedicalDbContext> options) : DbContext(options)
{
}