using MedicalERP.Dtos;
using MedicalERP.Services;
using Microsoft.AspNetCore.Mvc;

namespace MedicalERP.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClinicController(IClinicService service) : ControllerBase
{
    [HttpPost("register")]
    public async Task<ActionResult<ClinicResponse>> Register([FromBody] ClinicRegisterRequest request)
    {
        try
        {
            var result = await service.RegisterAsync(request);
            return StatusCode(StatusCodes.Status201Created, result);
        }
        catch (InvalidOperationException ex) when (ex.Message == "DUPLICATE_REGISTRATION_NO")
        {
            return Conflict(new
            {
                message = "A clinic with this registration number is already registered."
            });
        }
    }
}