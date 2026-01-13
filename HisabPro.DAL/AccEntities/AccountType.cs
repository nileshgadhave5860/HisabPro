
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
namespace HisabPro.DAL.AccEntities
{

    [Table("account_type", Schema = "acc")]
    public class AccountType
    {
        [Key]
        [Column("acctypeid")]
        public int AccTypeId { get; set; }   // Primary Key

        [Required]
        [Column("acctypename")]
        [MaxLength(100)]
        public string AccTypeName { get; set; }   // Account type name

        [Required]
        [Column("flag")]
        [StringLength(1)]
        public char Flag { get; set; }   // Allowed values: 'b','p','t'

        [Column("isactive")]
        public bool IsActive { get; set; } = true;   // Default true
    }
}