using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HisabPro.DAL.Entities;

[Table("clients")]
public class Client
{
    [Key]
    [Column("clientid")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int ClientId { get; set; }

    [Required]
    [Column("clientname")]
    [MaxLength(150)]
    public string ClientName { get; set; } = string.Empty;

    [Column("contactperson")]
    [MaxLength(100)]
    public string? ContactPerson { get; set; }

    [Column("phone")]
    [MaxLength(20)]
    public string? Phone { get; set; }

    [Column("email")]
    [MaxLength(100)]
    public string? Email { get; set; }

    [Column("address")]
    public string? Address { get; set; }

    [Column("city")]
    [MaxLength(50)]
    public string? City { get; set; }

    [Column("countryid")]
    public int CountryId { get; set; } = 1;

    [Column("stateid")]
    public int StateId { get; set; } = 1;

    [Column("gstin")]
    [MaxLength(20)]
    public string? Gstin { get; set; }

    [Column("pan")]
    [MaxLength(20)]
    public string? Pan { get; set; }

    [Column("isactive")]
    public bool IsActive { get; set; } = true;

    [Column("createdat")]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [Column("activeat")]
    public DateTime ActiveAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("StateId")]
    public State? State { get; set; }
    [ForeignKey("CountryId")]
    public Country? Country { get; set; }
}
