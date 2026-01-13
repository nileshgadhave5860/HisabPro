namespace HisabPro.DTO.Models;

public class CreateClientRequestDto
{
    public int StateId { get; set; }
    public int CountryId { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string? ContactPerson { get; set; }
    public string? Phone { get; set; }
    public string? Email { get; set; }
    public string? Address { get; set; }
    public string? City { get; set; }
    public string State { get; set; } = "Maharashtra";
    public string Country { get; set; } = "India";
    public string? Gstin { get; set; }
    public string? Pan { get; set; }
}
