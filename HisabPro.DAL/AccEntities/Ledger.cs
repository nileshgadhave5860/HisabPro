using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using HisabPro.DAL.AccEntities;
using HisabPro.DAL.Entities;
namespace HisabPro.DAL.AccEntities
{
[Table("ledger", Schema = "acc")]
public class Ledger
{
    [Key]
    [Column("ledgerid")]
    public int LedgerId { get; set; }   // Primary Key

    [Required]
    [Column("yearid")]
    public int YearId { get; set; }     // FK to YearMaster

    [Required]
    [Column("accid")]
    public int AccId { get; set; }      // FK to Account

    [Required]
    [Column("trxid")]
    public Guid TrxId { get; set; }     // Unique Transaction GUID

    [Required]
    [Column("trx_date")]
    public DateTime TrxDate { get; set; }   // Transaction date

    [Column("debit", TypeName = "numeric(12,2)")]
    public decimal Debit { get; set; } = 0;   // Debit amount

    [Column("credit", TypeName = "numeric(12,2)")]
    public decimal Credit { get; set; } = 0;  // Credit amount

    [Column("narration")]
    [MaxLength(255)]
    public string Narration { get; set; }     // Description / remarks

    [Column("isactive")]
    public bool IsActive { get; set; } = true;   // Default true

    // Navigation properties (optional, for EF Core relationships)
    [ForeignKey("AccId")]
    public Account Account { get; set; }
    [ForeignKey("YearId")]
    public YearMaster YearMaster { get; set; }
}
}
