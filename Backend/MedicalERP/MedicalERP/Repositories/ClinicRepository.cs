using MedicalERP.Data;
using MedicalERP.Dtos;
using MedicalERP.Models;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace MedicalERP.Repositories;

public class ClinicRepository(MedicalDbContext db) : IClinicRepository
{
    public async Task<Clinic> RegisterAsync(ClinicRegisterRequest r)
    {
        try
        {
            var rows = await db.Database.SqlQuery<Clinic>($"""
                SELECT clinic_id AS "ClinicId", clinic_name AS "ClinicName"
                FROM public.fn_register_clinic(
                    {r.ClinicName}::text, {r.OwnerName}::text, {r.RegistrationNo}::text,
                    {r.MobileNo}::text, {r.Email}::text, {r.Address}::text,
                    {r.City}::text, {r.State}::text, {r.Pincode}::text
                )
                """).ToListAsync();

            return rows.Single();
        }
        catch (PostgresException ex) when (ex.SqlState == "23505")
        {
            throw new InvalidOperationException("DUPLICATE_REGISTRATION_NO", ex);
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException pgEx && pgEx.SqlState == "23505")
        {
            throw new InvalidOperationException("DUPLICATE_REGISTRATION_NO", ex);
        }
    }
}