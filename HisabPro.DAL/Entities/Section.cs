using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HisabPro.DAL.Entities;

[Table("sections")]
public class Section
{
    [Key]
    [Column("sectionid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int SectionId { get; set; }

    [Column("moduleid")]
    public int ModuleId { get; set; }

    [Required]
    [Column("sectionname")]
    [MaxLength(100)]
    public string SectionName { get; set; } = string.Empty;

    [Column("description")]
    public string? Description { get; set; }

    [Column("isactive")]
    public bool IsActive { get; set; } = true;

    [Column("createdat")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    [ForeignKey("ModuleId")]
    [JsonIgnore]
    public virtual Module? Module { get; set; }

    public virtual ICollection<Menu> Menus { get; set; } = new List<Menu>();
}
