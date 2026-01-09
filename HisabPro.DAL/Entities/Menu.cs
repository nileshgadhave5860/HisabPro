using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HisabPro.DAL.Entities;

[Table("menus")]
public class Menu
{
    [Key]
    [Column("menuid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int MenuId { get; set; }

    [Column("sectionid")]
    public int SectionId { get; set; }

    [Required]
    [Column("menuname")]
    [MaxLength(100)]
    public string MenuName { get; set; } = string.Empty;

    [Column("routepath")]
    [MaxLength(200)]
    public string? RoutePath { get; set; }

    [Column("icon")]
    [MaxLength(50)]
    public string? Icon { get; set; }

    [Column("displayorder")]
    public int DisplayOrder { get; set; } = 0;

    [Column("isactive")]
    public bool IsActive { get; set; } = true;

    [Column("createdat")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    [ForeignKey("SectionId")]
    [JsonIgnore]
    public virtual Section? Section { get; set; }
}
