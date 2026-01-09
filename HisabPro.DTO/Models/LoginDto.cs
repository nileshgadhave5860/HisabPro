namespace HisabPro.DTO.Models;

public class LoginRequestDto
{
    public string UserName { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class LoginResponseDto
{
    public bool IsSuccess { get; set; }
    public string Message { get; set; } = string.Empty;
    public int? UserId { get; set; }
    public string? FullName { get; set; }
    public int? ClientId { get; set; }
    public int? RoleId { get; set; }
    public string? RoleName { get; set; }
    public bool? IsAdmin { get; set; }
    public int? YearId { get; set; }
    public string? YearValue { get; set; }
    public string Language { get; set; } = "EN";
}
