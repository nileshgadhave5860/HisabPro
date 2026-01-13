using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HisabPro.DAL.Entities
{
    [Table("partytype")]
    public class PartyType
    {
        [Key]
        [Column("partytypeid")]
        public int PartyTypeId { get; set; }

        [Column("typename")]
        public string TypeName { get; set; } = string.Empty;

        [Column("description")]
        public string? Description { get; set; }

        [Column("isactive")]
        public bool IsActive { get; set; } = true;

        [Column("createdat")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updatedat")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
