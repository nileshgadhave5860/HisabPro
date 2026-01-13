using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HisabPro.DAL.Entities
{
    [Table("country")]
    public class Country
    {
        [Key]
        [Column("countryid")]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int CountryId { get; set; }

        [Required]
        [Column("countryname")]
        [MaxLength(100)]
        public string CountryName { get; set; } = string.Empty;

        [Column("countrycode")]
        [MaxLength(10)]
        public string? CountryCode { get; set; }

        [Column("isactive")]
        public bool IsActive { get; set; } = true;

        [Column("createdat")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updatedat")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        [JsonIgnore]
        public virtual ICollection<State>? States { get; set; }

        [JsonIgnore]
        public virtual ICollection<Client>? Clients { get; set; }
    }
}
