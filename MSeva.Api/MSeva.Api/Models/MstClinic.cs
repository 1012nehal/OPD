using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Net;

namespace MSeva.Api.Models;

[Table("mst_Clinic", Schema = "public")]
public class MstClinic
{
    [Key]
    [Column("Sr_No")]
    public long SrNo { get; set; }

    [Column("Clinic_Code")]
    [MaxLength(20)]
    public string ClinicCode { get; set; } = string.Empty;

    [Column("Clinic_Name_Marathi")]
    public string ClinicNameMarathi { get; set; } = string.Empty;

    [Column("Clinic_Name_English")]
    public string ClinicNameEnglish { get; set; } = string.Empty;

    [Column("Clinic_Type_Code")]
    public string ClinicTypeCode { get; set; } = string.Empty;

    [Column("Clinic_Hno_Area_Marathi")]
    public string ClinicHnoAreaMarathi { get; set; } = string.Empty;

    [Column("Clinic_Hno_Area_English")]
    public string ClinicHnoAreaEnglish { get; set; } = string.Empty;

    [Column("Clinic_City_Code")]
    public string ClinicCityCode { get; set; } = string.Empty;

    [Column("Clinic_State_Code")]
    public string ClinicStateCode { get; set; } = string.Empty;

    [Column("Clinic_Primary_Phone_No")]
    public string? ClinicPrimaryPhoneNo { get; set; }

    [Column("Clinic_Primary_Mobile_No")]
    public string ClinicPrimaryMobileNo { get; set; } = string.Empty;

    [Column("Clinic_Primary_Toll_Free_No")]
    public string? ClinicPrimaryTollFreeNo { get; set; }

    [Column("Clinic_Registration_No")]
    public string ClinicRegistrationNo { get; set; } = string.Empty;

    [Column("Doctor_Name_Marathi")]
    public string DoctorNameMarathi { get; set; } = string.Empty;

    [Column("Doctor_Name_English")]
    public string DoctorNameEnglish { get; set; } = string.Empty;

    [Column("Doctor_Hno_Area_Marathi")]
    public string DoctorHnoAreaMarathi { get; set; } = string.Empty;

    [Column("Doctor_Hno_Area_English")]
    public string DoctorHnoAreaEnglish { get; set; } = string.Empty;

    [Column("Doctor_City_Code")]
    public string DoctorCityCode { get; set; } = string.Empty;

    [Column("Doctor_State_Code")]
    public string DoctorStateCode { get; set; } = string.Empty;

    [Column("Doctor_Primary_Phone_No")]
    public string? DoctorPrimaryPhoneNo { get; set; }

    [Column("Doctor_Primary_Mobile_No")]
    public string? DoctorPrimaryMobileNo { get; set; }

    [Column("Doctor_Signature")]
    public string? DoctorSignature { get; set; }

    [Column("Clinic_Photo")]
    public string ClinicPhoto { get; set; } = string.Empty;

    [Column("Doctor_Photo")]
    public string? DoctorPhoto { get; set; }

    [Column("Clinic_Logo")]
    public string ClinicLogo { get; set; } = string.Empty;

    [Column("Doctor_Certificate")]
    public string DoctorCertificate { get; set; } = string.Empty;

    [Column("Clinic_Latitude")]
    public double ClinicLatitude { get; set; }

    [Column("Clinic_Longitude")]
    public double ClinicLongitude { get; set; }

    [Column("No_Of_Branches")]
    public long NoOfBranches { get; set; } = 1;

    [Column("Secondary_Language")]
    public string SecondaryLanguage { get; set; } = "MR";

    [Column("SMS_Facility")]
    public string SmsFacility { get; set; } = "No";

    [Column("WhatsApp_Facility")]
    public string WhatsAppFacility { get; set; } = "No";

    [Column("Remark")]
    public string? Remark { get; set; }

    [Column("Entry_Latitude")]
    public double? EntryLatitude { get; set; }

    [Column("Entry_Longitude")]
    public double? EntryLongitude { get; set; }

    [Column("Active_Deactive_Status")]
    public string ActiveDeactiveStatus { get; set; } = "Active";

    [Column("Record_Status")]
    public string RecordStatus { get; set; } = "Draft";

    [Column("Entry_Date")]
    public DateTimeOffset EntryDate { get; set; } = DateTimeOffset.UtcNow;

    [Column("Entry_User_Code")]
    public string EntryUserCode { get; set; } = "SYSTEM";

    [Column("Machine_IP")]
    public IPAddress? MachineIp { get; set; }

    public MstClinicType? ClinicType { get; set; }
}
