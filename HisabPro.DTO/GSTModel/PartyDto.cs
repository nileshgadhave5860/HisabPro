using HisabPro.DTO.Enums;

namespace HisabPro.DTO.GSTModel;

public class PartyDto
{
    public int PartyId { get; set; }
    public int ClientId { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public string? Gstin { get; set; }
    public string? Pan { get; set; }
    public string? Addr1 { get; set; }
    public string? Addr2 { get; set; }
    public string? CountryName{ get; set; }
    public int? CountryId { get; set; } = 1;
    public string? StateName{ get; set; }
    public int? StateId { get; set; } = 14;
    public string? Pin { get; set; }
    public string? Email { get; set; }
    public string? Mobile { get; set; }
     public BalanceType OpeningBalanceType { get; set; } 
    public decimal OpeningBalance { get; set; } = 0;
    public string PartyTypes { get; set; } = "[]";
}
public class PartyRequestDto
{
    public int ClientId { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public string? Gstin { get; set; }
    public string? Pan { get; set; }
    public string? Addr1 { get; set; }
    public string? Addr2 { get; set; }
    public int? CountryId { get; set; } = 1;
    public int? StateId { get; set; } = 14;
    public string? Pin { get; set; }
    public string? Email { get; set; }
    public string? Mobile { get; set; }
    public BalanceType OpeningBalanceType { get; set; } 
    public decimal OpeningBalance { get; set; } = 0;
    public string PartyTypes { get; set; } = "[]";
    public int YearId { get; set; } 

}

public class PartyUpdateRequestDto
{
    public int PartyId { get; set; }
    public int ClientId { get; set; }
    public string PartyName { get; set; } = string.Empty;
    public string? Gstin { get; set; }
    public string? Pan { get; set; }
    public string? Addr1 { get; set; }
    public string? Addr2 { get; set; }
    public int? CountryId { get; set; } = 1;
    public int? StateId { get; set; } = 14;
    public string? Pin { get; set; }
    public string? Email { get; set; }
    public string? Mobile { get; set; }
    public BalanceType OpeningBalanceType { get; set; } 
    public decimal OpeningBalance { get; set; } = 0;
    public string PartyTypes { get; set; } = "[]";
    public int YearId { get; set; } 

}