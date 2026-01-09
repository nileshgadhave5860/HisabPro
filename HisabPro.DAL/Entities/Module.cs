using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HisabPro.DAL.Entities;

[Table("modules")]
public class Module
{
    [Key]
    [Column("moduleid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int ModuleId { get; set; }

    [Required]
    [Column("modulename")]
    [MaxLength(100)]
    public string ModuleName { get; set; } = string.Empty;

    [Column("description")]
    public string? Description { get; set; }

    [Column("isactive")]
    public bool IsActive { get; set; } = true;

    [Column("createdat")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public virtual ICollection<Section> Sections { get; set; } = new List<Section>();
}
