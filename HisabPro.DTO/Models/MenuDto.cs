namespace HisabPro.DTO.Models;

public class MenuDto
{
    public int MenuId { get; set; }
    public int SectionId { get; set; }
    public string? SectionName { get; set; }
    public string MenuName { get; set; } = string.Empty;
    public string? RoutePath { get; set; }
    public string? Icon { get; set; }   
    public bool IsActive { get; set; } = true;

}

public class MenuRequestDto
{   
    public int SectionId { get; set; }
    public string MenuName { get; set; } = string.Empty;
    public string? RoutePath { get; set; }
    public string? Icon { get; set; }      

}