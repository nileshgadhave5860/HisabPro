namespace HisabPro.DTO.Models;

public class ClientRegistrationDto
{
    // Client Information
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

    // User Information
    public string UserName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;

    // Year Information
    public string YearValue { get; set; } = string.Empty;

    // Role Configuration (optional - MenuIds for the admin role)
    public List<int> MenuIds { get; set; } = new List<int>();
}
