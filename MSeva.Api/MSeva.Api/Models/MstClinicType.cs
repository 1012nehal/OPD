using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MSeva.Api.Models;

[Table("mst_clinic_type", Schema = "public")]
public class MstClinicType
{
    [Key]
    [Column("clinic_type_code")]
    [MaxLength(10)]
    public string ClinicTypeCode { get; set; } = string.Empty;

    [Column("clinic_type_name")]
    [MaxLength(100)]
    public string ClinicTypeName { get; set; } = string.Empty;

    [Column("is_active")]
    public bool IsActive { get; set; } = true;
}
