using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using HisabPro.DAL.Entities;
namespace HisabPro.DAL.AccEntities
{
[Table("account", Schema = "acc")]
public class Account
{
    [Key]
    [Column("accid")]
    public int AccId { get; set; }   // Primary Key

    [Required]
    [Column("acctypeid")]
    public int AccTypeId { get; set; }   // FK to AccountType

    [Required]
    [Column("clientid")]
    public int ClientId { get; set; }    // FK to Clients

    [Required]
    [Column("accname")]
    [MaxLength(150)]
    public string AccName { get; set; }  // Account name
    
    [Column("opening_balance_trxid")]
    public Guid? OpeningBalanceTrxId { get; set; }  // FK to Ledger for opening balance
    [Column("isactive")]
    public bool IsActive { get; set; } = true;   // Default true

    // Navigation properties (optional, for EF Core relationships)
    [ForeignKey("AccTypeId")]
    public AccountType AccountType { get; set; }
    [ForeignKey("ClientId")]
    public Client Client { get; set; }
    public ICollection<Ledger> Ledgers { get; set; }
    public ICollection<Party> Parties { get; set; }

}
}
