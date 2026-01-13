using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json;

namespace HisabPro.DAL.Entities
{
    [Table("party", Schema = "gst")]
    public class Party
    {
        [Key]
        [Column("partyid")]
        public int PartyId { get; set; }

        [Column("clientid")]
        public int ClientId { get; set; }
        [Column("accid")]
        public int AccId { get; set; } 

        [Column("partyname")]
        public string PartyName { get; set; } = string.Empty;

        [Column("gstin")]
        public string? Gstin { get; set; }

        [Column("pan")]
        public string? Pan { get; set; }

        [Column("addr1")]
        public string? Addr1 { get; set; }

        [Column("addr2")]
        public string? Addr2 { get; set; }

        [Column("countryid")]
        public int? CountryId { get; set; } = 1;

        [Column("stateid")]
        public int? StateId { get; set; } = 14;

        [Column("pin")]
        public string? Pin { get; set; }

        [Column("email")]
        public string? Email { get; set; }

        [Column("mobile")]
        public string? Mobile { get; set; }

        [Column("partytypes")]
        public string PartyTypes { get; set; } = "[]";       

        [Column("isactive")]
        public bool IsActive { get; set; } = true;

        [Column("createdat")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Column("updatedat")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        [ForeignKey("ClientId")]
        public Client? Client { get; set; }
        [ForeignKey("CountryId")]
        public Country? Country { get; set; }
        [ForeignKey("StateId")]
        public State? State { get; set; }
        [ForeignKey("AccId")]        
        public AccEntities.Account? Account { get; set; }


    }
}
