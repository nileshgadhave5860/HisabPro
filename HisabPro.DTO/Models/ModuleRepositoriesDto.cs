namespace HisabPro.DTO.Models;
public class ModelResponseDto
{
     public int ModuleId { get; set; }
     public string ModuleName { get; set; } = string.Empty;
     public string? Description { get; set; }
      public bool IsActive { get; set; } = true;
}