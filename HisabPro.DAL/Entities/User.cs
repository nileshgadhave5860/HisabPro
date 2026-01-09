using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HisabPro.DAL.Entities;

[Table("users")]
public class User
{
    [Key]
    [Column("userid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int UserId { get; set; }

    [Column("clientid")]
    public int ClientId { get; set; }

    [Required]
    [Column("username")]
    [MaxLength(100)]
    public string UserName { get; set; } = string.Empty;

    [Required]
    [Column("passwordhash")]
    [MaxLength(255)]
    public string PasswordHash { get; set; } = string.Empty;
 [Required]
    [Column("fullname")]
    [MaxLength(100)]
    public string FullName { get; set; } = string.Empty;

    [Column("roleid")]
    public int RoleId { get; set; }

    [Column("isadmin")]
    public bool IsAdmin { get; set; } = false;

    [Column("createdat")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    [ForeignKey("ClientId")]
    public virtual Client? Client { get; set; }

    [ForeignKey("RoleId")]
    public virtual Role? Role { get; set; }
}
