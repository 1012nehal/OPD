using System.Net;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MSeva.Api.Data;
using MSeva.Api.DTOs;
using MSeva.Api.Models;

namespace MSeva.Api.Controllers;

[ApiController]
[Route("api/clinics")]
public sealed class ClinicsController(MedicalDbContext db) : ControllerBase
{
    private static readonly Dictionary<string, string[]> AllowedTransitions = new(StringComparer.OrdinalIgnoreCase)
    {
        ["Draft"] = ["Submitted"],
        ["Submitted"] = ["Approved", "Rejected", "Draft"],
        ["Rejected"] = ["Draft", "Submitted"],
        ["Approved"] = []
    };

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ClinicResponseDto>>> GetAll(CancellationToken ct)
    {
        var list = await db.Clinics
            .AsNoTracking()
            .Include(c => c.ClinicType)
            .OrderBy(c => c.SrNo)
            .Select(c => MapClinic(c))
            .ToListAsync(ct);

        return Ok(list);
    }

    [HttpGet("{clinicCode}")]
    public async Task<ActionResult<ClinicResponseDto>> GetByCode(string clinicCode, CancellationToken ct)
    {
        var clinic = await db.Clinics
            .AsNoTracking()
            .Include(c => c.ClinicType)
            .FirstOrDefaultAsync(c => c.ClinicCode == clinicCode, ct);

        return clinic is null ? NotFound() : Ok(MapClinic(clinic));
    }

    [HttpPatch("{clinicCode}/status")]
    public async Task<ActionResult<ClinicResponseDto>> UpdateRecordStatus(
        string clinicCode,
        [FromBody] ClinicStatusUpdateDto dto,
        CancellationToken ct)
    {
        var normalizedTarget = dto.RecordStatus.Trim() switch
        {
            var s when s.Equals("Draft", StringComparison.OrdinalIgnoreCase) => "Draft",
            var s when s.Equals("Submitted", StringComparison.OrdinalIgnoreCase) => "Submitted",
            var s when s.Equals("Approved", StringComparison.OrdinalIgnoreCase) => "Approved",
            var s when s.Equals("Rejected", StringComparison.OrdinalIgnoreCase) => "Rejected",
            _ => string.Empty
        };

        if (string.IsNullOrEmpty(normalizedTarget))
            return BadRequest(new { message = "RecordStatus must be Draft, Submitted, Approved, or Rejected." });

        if (normalizedTarget == "Rejected" && string.IsNullOrWhiteSpace(dto.Remark))
            return BadRequest(new { message = "Remark is required when rejecting a clinic." });

        var clinic = await db.Clinics
            .Include(c => c.ClinicType)
            .FirstOrDefaultAsync(c => c.ClinicCode == clinicCode, ct);

        if (clinic is null)
            return NotFound();

        var current = clinic.RecordStatus;
        if (!AllowedTransitions.TryGetValue(current, out var nextStates) || !nextStates.Contains(normalizedTarget))
            return Conflict(new { message = $"Invalid transition from '{current}' to '{normalizedTarget}'." });

        clinic.RecordStatus = normalizedTarget;
        if (!string.IsNullOrWhiteSpace(dto.Remark))
            clinic.Remark = dto.Remark.Trim();

        if (!string.IsNullOrWhiteSpace(dto.UpdatedBy))
            clinic.EntryUserCode = dto.UpdatedBy.Trim();

        clinic.MachineIp = ResolveClientIp();

        await db.SaveChangesAsync(ct);
        return Ok(MapClinic(clinic));
    }

    [HttpPatch("{clinicCode}/active-status")]
    public async Task<ActionResult<ClinicResponseDto>> UpdateActiveStatus(
        string clinicCode,
        [FromBody] ClinicActiveStatusDto dto,
        CancellationToken ct)
    {
        var normalized = dto.ActiveDeactiveStatus.Trim() switch
        {
            var s when s.Equals("Active", StringComparison.OrdinalIgnoreCase) => "Active",
            var s when s.Equals("Inactive", StringComparison.OrdinalIgnoreCase) => "Inactive",
            _ => string.Empty
        };

        if (string.IsNullOrEmpty(normalized))
            return BadRequest(new { message = "ActiveDeactiveStatus must be Active or Inactive." });

        var clinic = await db.Clinics
            .Include(c => c.ClinicType)
            .FirstOrDefaultAsync(c => c.ClinicCode == clinicCode, ct);

        if (clinic is null)
            return NotFound();

        clinic.ActiveDeactiveStatus = normalized;
        if (!string.IsNullOrWhiteSpace(dto.UpdatedBy))
            clinic.EntryUserCode = dto.UpdatedBy.Trim();

        clinic.MachineIp = ResolveClientIp();

        await db.SaveChangesAsync(ct);
        return Ok(MapClinic(clinic));
    }

    private IPAddress? ResolveClientIp()
    {
        var ip = HttpContext.Connection.RemoteIpAddress;
        if (ip is null) return null;
        if (ip.IsIPv4MappedToIPv6) return ip.MapToIPv4();
        return IPAddress.IPv6Loopback.Equals(ip) ? IPAddress.Loopback : ip;
    }

    private static ClinicResponseDto MapClinic(MstClinic c) => new()
    {
        SrNo = c.SrNo,
        ClinicCode = c.ClinicCode,
        ClinicTypeCode = c.ClinicTypeCode,
        ClinicTypeName = c.ClinicType?.ClinicTypeName,
        ClinicNameMarathi = c.ClinicNameMarathi,
        ClinicNameEnglish = c.ClinicNameEnglish,
        ClinicCityCode = c.ClinicCityCode,
        ClinicStateCode = c.ClinicStateCode,
        ClinicRegistrationNo = c.ClinicRegistrationNo,
        DoctorNameEnglish = c.DoctorNameEnglish,
        NoOfBranches = c.NoOfBranches,
        ActiveDeactiveStatus = c.ActiveDeactiveStatus,
        RecordStatus = c.RecordStatus,
        EntryDate = c.EntryDate,
        EntryUserCode = c.EntryUserCode,
        MachineIp = c.MachineIp?.ToString()
    };
}