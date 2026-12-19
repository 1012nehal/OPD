using System.ComponentModel.DataAnnotations;

namespace MSeva.Api.DTOs;

public sealed class ClinicCreateDto
{
    [Required] public string ClinicTypeCode { get; set; } = string.Empty;
    [Required] public string ClinicNameMarathi { get; set; } = string.Empty;
    [Required] public string ClinicNameEnglish { get; set; } = string.Empty;

    [Required] public string ClinicHnoAreaMarathi { get; set; } = string.Empty;
    [Required] public string ClinicHnoAreaEnglish { get; set; } = string.Empty;
    [Required] public string ClinicCityCode { get; set; } = string.Empty;
    [Required] public string ClinicStateCode { get; set; } = string.Empty;

    public string? ClinicPrimaryPhoneNo { get; set; }
    [Required] public string ClinicPrimaryMobileNo { get; set; } = string.Empty;
    public string? ClinicPrimaryTollFreeNo { get; set; }
    [Required] public string ClinicRegistrationNo { get; set; } = string.Empty;

    [Required] public string DoctorNameMarathi { get; set; } = string.Empty;
    [Required] public string DoctorNameEnglish { get; set; } = string.Empty;
    [Required] public string DoctorHnoAreaMarathi { get; set; } = string.Empty;
    [Required] public string DoctorHnoAreaEnglish { get; set; } = string.Empty;
    [Required] public string DoctorCityCode { get; set; } = string.Empty;
    [Required] public string DoctorStateCode { get; set; } = string.Empty;

    public string? DoctorPrimaryPhoneNo { get; set; }
    public string? DoctorPrimaryMobileNo { get; set; }
    public string? DoctorSignature { get; set; }

    [Required] public string ClinicPhoto { get; set; } = string.Empty;
    public string? DoctorPhoto { get; set; }
    [Required] public string ClinicLogo { get; set; } = string.Empty;
    [Required] public string DoctorCertificate { get; set; } = string.Empty;

    [Required] public double ClinicLatitude { get; set; }
    [Required] public double ClinicLongitude { get; set; }

    [Range(1, 3)]
    public long NoOfBranches { get; set; } = 1;

    public string SecondaryLanguage { get; set; } = "MR";
    public string SmsFacility { get; set; } = "No";
    public string WhatsAppFacility { get; set; } = "No";

    public string? Remark { get; set; }
    public double? EntryLatitude { get; set; }
    public double? EntryLongitude { get; set; }
    public string EntryUserCode { get; set; } = "SYSTEM";
}

public sealed class ClinicResponseDto
{
    public long SrNo { get; set; }
    public string ClinicCode { get; set; } = string.Empty;
    public string ClinicTypeCode { get; set; } = string.Empty;
    public string? ClinicTypeName { get; set; }
    public string ClinicNameMarathi { get; set; } = string.Empty;
    public string ClinicNameEnglish { get; set; } = string.Empty;
    public string ClinicCityCode { get; set; } = string.Empty;
    public string ClinicStateCode { get; set; } = string.Empty;
    public string ClinicRegistrationNo { get; set; } = string.Empty;
    public string DoctorNameEnglish { get; set; } = string.Empty;
    public long NoOfBranches { get; set; }
    public string ActiveDeactiveStatus { get; set; } = string.Empty;
    public string RecordStatus { get; set; } = string.Empty;
    public DateTimeOffset EntryDate { get; set; }
    public string EntryUserCode { get; set; } = string.Empty;
    public string? MachineIp { get; set; }
}

public sealed class ClinicTypeDto
{
    public string ClinicTypeCode { get; set; } = string.Empty;
    public string ClinicTypeName { get; set; } = string.Empty;
}

public sealed class ClinicStatusUpdateDto
{
    [Required]
    public string RecordStatus { get; set; } = string.Empty;

    public string? Remark { get; set; }
    public string? UpdatedBy { get; set; }
}

public sealed class ClinicActiveStatusDto
{
    [Required]
    public string ActiveDeactiveStatus { get; set; } = string.Empty;

    public string? UpdatedBy { get; set; }
}
