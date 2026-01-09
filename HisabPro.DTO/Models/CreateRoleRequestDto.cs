namespace HisabPro.DTO.Models;

public class CreateRoleRequestDto
{
    public int ClientId { get; set; }
    public string RoleName { get; set; } = string.Empty;
    public bool IsAdmin { get; set; } = false;
    public List<int> MenuIds { get; set; } = new List<int>();
}

public class UpdateRoleModuleConfigDto
{
    public int RoleId { get; set; }
    public List<int> MenuIds { get; set; } = new List<int>();
}
