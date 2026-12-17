using MedicalERP.Dtos;
using MedicalERP.Repositories;

namespace MedicalERP.Services;

public class ClinicService(IClinicRepository repository) : IClinicService
{
    public async Task<ClinicResponse> RegisterAsync(ClinicRegisterRequest request)
    {
        var clinic = await repository.RegisterAsync(request);
        return new ClinicResponse(clinic.ClinicId, clinic.ClinicName);
    }
}