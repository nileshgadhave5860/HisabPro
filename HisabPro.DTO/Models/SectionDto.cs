namespace Hisabpro.DTO.Models;

    public class SectionDto
    {
        public int SectionId { get; set; }
        public string SectionName { get; set; } = string.Empty;
        public int ModuleId { get; set; }
        public string ModuleName { get; set; } = string.Empty;
        public string? Description { get; set; }
         public bool IsActive { get; set; } = true;
    }
    public class SectionRequestDto
    {
       
        public string SectionName { get; set; } = string.Empty;
        public int ModuleId { get; set; }
        public string? Description { get; set; }
         public bool IsActive { get; set; } = true;
    }
