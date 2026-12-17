namespace MedicalERP.Dtos;

public record ClinicRegisterRequest(
    string ClinicName,
    string OwnerName,
    string RegistrationNo,
    string MobileNo,
    string Email,
    string Address,
    string City,
    string State,
    string Pincode
);