using Microsoft.EntityFrameworkCore;
using MSeva.Api.Models;

namespace MSeva.Api.Data;

public class MedicalDbContext(DbContextOptions<MedicalDbContext> options) : DbContext(options)
{
    public DbSet<MstClinic> Clinics => Set<MstClinic>();
    public DbSet<MstClinicType> ClinicTypes => Set<MstClinicType>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<MstClinicType>(entity =>
        {
            entity.ToTable("mst_clinic_type", "public");
            entity.HasKey(e => e.ClinicTypeCode);
        });

        modelBuilder.Entity<MstClinic>(entity =>
        {
            entity.ToTable("mst_Clinic", "public");
            entity.HasKey(e => e.SrNo);

            entity.Property(e => e.SrNo)
                  .ValueGeneratedOnAdd();

            // DB BEFORE INSERT trigger generates the 10-digit Clinic_Code
            entity.Property(e => e.ClinicCode)
                  .ValueGeneratedOnAdd();

            entity.HasIndex(e => e.ClinicCode)
                  .IsUnique();

            entity.HasOne(e => e.ClinicType)
                  .WithMany()
                  .HasForeignKey(e => e.ClinicTypeCode)
                  .HasConstraintName("fk_mst_clinic_type");
        });
    }
}
