using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HisabPro.DAL.Entities
{
    [Table("state")]
    public class State
    {
        [Key]
        [Column("stateid")]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int StateId { get; set; }

        [Required]
        [Column("statename")]
        [MaxLength(100)]
        public string StateName { get; set; } = string.Empty;

        [Column("statecode")]
        [MaxLength(10)]
        public string? StateCode { get; set; }

        [Column("countryid")]
        public int CountryId { get; set; }

        [Column("isactive")]
        public bool IsActive { get; set; } = true;

        [Column("createdat")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updatedat")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation property
        [ForeignKey("CountryId")]
        [JsonIgnore]
        public virtual Country? Country { get; set; }
    }
}
