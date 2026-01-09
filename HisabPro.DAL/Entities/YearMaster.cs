using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HisabPro.DAL.Entities;

[Table("yearmaster")]
public class YearMaster
{
    [Key]
    [Column("yearid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int YearId { get; set; }

    [Column("clientid")]
    public int ClientId { get; set; }

    [Required]
    [Column("yearvalue")]
    [MaxLength(10)]
    public string YearValue { get; set; } = string.Empty;

    [Column("isactive")]
    public bool IsActive { get; set; } = true;

    [Column("createdat")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [Column("updatedat")]
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    [ForeignKey("ClientId")]
    public virtual Client? Client { get; set; }
}
