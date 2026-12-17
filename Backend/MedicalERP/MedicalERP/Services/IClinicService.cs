using MedicalERP.Dtos;

namespace MedicalERP.Services;

public interface IClinicService
{
    Task<ClinicResponse> RegisterAsync(ClinicRegisterRequest request);
}