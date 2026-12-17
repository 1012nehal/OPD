using MedicalERP.Dtos;
using MedicalERP.Models;

namespace MedicalERP.Repositories;

public interface IClinicRepository
{
    Task<Clinic> RegisterAsync(ClinicRegisterRequest request);
}