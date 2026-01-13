namespace HisabPro.DTO.Models;

public class CreateModuleRequestDto
{
    public string ModuleName { get; set; } = string.Empty;
    public string? Description { get; set; }

}


public class GetModuleResponseDto
{
    public int ModuleId { get; set; }
    public string ModuleName { get; set; } = string.Empty;
    public string? Description { get; set; }
    public bool IsActive { get; set; }
}
public class CreateSectionRequestDto
{
    public int ModuleId { get; set; }
    public string SectionName { get; set; } = string.Empty;
    public string? Description { get; set; }
}
public class CreateMenuRequestDto
{
    public int SectionId { get; set; }
    public string MenuName { get; set; } = string.Empty;
    public string? RoutePath { get; set; }
    public string? Icon { get; set; }
    public int DisplayOrder { get; set; } = 0;

}

public class CountryDto
{
    public int CountryId { get; set; }
    public string CountryName { get; set; } = string.Empty;
}
public class StateDto
{
    public int StateId { get; set; }
    public string StateName { get; set; } = string.Empty;
    
}