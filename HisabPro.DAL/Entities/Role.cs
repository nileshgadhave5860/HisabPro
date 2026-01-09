using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HisabPro.DAL.Entities;

[Table("roles")]
public class Role
{
    [Key]
    [Column("roleid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int RoleId { get; set; }

    [Column("clientid")]
    public int ClientId { get; set; }

    [Required]
    [Column("rolename")]
    [MaxLength(50)]
    public string RoleName { get; set; } = string.Empty;

    [Column("isadmin")]
    public bool IsAdmin { get; set; } = false;

    [Required]
    [Column("moduleconfig", TypeName = "jsonb")]
    public string ModuleConfig { get; set; } = string.Empty;

    // Navigation properties
    [ForeignKey("ClientId")]
    public virtual Client? Client { get; set; }

    public virtual ICollection<User> Users { get; set; } = new List<User>();
}
