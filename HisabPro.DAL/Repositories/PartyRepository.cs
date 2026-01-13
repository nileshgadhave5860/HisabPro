
using HisabPro.DAL.AccEntities;
using HisabPro.DAL.Entities;
using HisabPro.DTO.Enums;
using HisabPro.DTO.GSTModel;
using HisabPro.DTO.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Query.Internal;
using System.Collections.Generic;
using System.Text.Json;
using System.Threading.Tasks;
namespace HisabPro.DAL.Repositories
{
    public interface IPartyRepository
    {
        Task<PartyDto> GetPartyByIdAsync(int partyId);
        Task<List<PartyDto>> GetAllPartiesAsync(int clientId);
        Task<ResponseDto> AddPartyAsync(PartyRequestDto partyDto);
        Task<ResponseDto> UpdatePartyAsync(PartyUpdateRequestDto party);
        Task<List<PartyTypeDto>> GetAllPartyTypesAsync();
        
    }
    public class PartyRepository : IPartyRepository
    {
        private readonly HisabProDbContext _context;

        public PartyRepository(HisabProDbContext context)
        {
            _context = context;
        }
        
        public async Task<List<PartyTypeDto>> GetAllPartyTypesAsync()
        {
            return await _context.PartyTypes.Where(x=>x.IsActive==true)
                .OrderBy(pt => pt.TypeName)
                .Select(pt => new PartyTypeDto
                {
                    PartyTypeId = pt.PartyTypeId,
                    TypeName = pt.TypeName
                })
                .ToListAsync();
        }
        
        public async Task<PartyDto> GetPartyByIdAsync(int partyId)
        {
            var data = await _context.Parties.Include(x => x.Country).Include(x => x.State)
            .FirstOrDefaultAsync(p => p.PartyId == partyId);
            if (data == null)
            {
                return null;
            }
            var ledgers = await _context.Ledgers.Include(x => x.Account)
                 .Where(l => l.AccId == data.AccId && l.Account.OpeningBalanceTrxId == l.TrxId).FirstOrDefaultAsync();
            if (ledgers != null)
            {
                data.Account = ledgers.Account;
            }

            var partyDto = new PartyDto
            {
                PartyId = data.PartyId,
                ClientId = data.ClientId,
                PartyName = data.PartyName,
                Gstin = data.Gstin,
                Pan = data.Pan,
                Addr1 = data.Addr1,
                Addr2 = data.Addr2,
                CountryId = data.CountryId,
                StateId = data.StateId,
                Pin = data.Pin,
                Email = data.Email,
                Mobile = data.Mobile,
                PartyTypes = data.PartyTypes,
                CountryName = data.Country != null ? data.Country.CountryName : null,
                StateName = data.State != null ? data.State.StateName : null,
                OpeningBalanceType = ledgers != null ? (ledgers.Debit > 0 ? BalanceType.Debit : BalanceType.Credit) : BalanceType.Debit,
                OpeningBalance = ledgers != null ? (ledgers.Debit > 0 ? ledgers.Debit : ledgers.Credit) : 0
            };
            return partyDto;
        }

        public async Task<List<PartyDto>> GetAllPartiesAsync(int clientId)
        {
            return await _context.Parties
            .Include(x => x.Country).Include(x => x.State)
            .Include(x => x.Account).ThenInclude(x => x.Ledgers)
                .Where(p => p.ClientId == clientId && p.IsActive == true)
                .OrderBy(p => p.PartyId)
                 .Select(data => new PartyDto
                 {
                     PartyId = data.PartyId,
                     ClientId = data.ClientId,
                     PartyName = data.PartyName,
                     Gstin = data.Gstin,
                     Pan = data.Pan,
                     Addr1 = data.Addr1,
                     Addr2 = data.Addr2,
                     CountryId = data.CountryId,
                     StateId = data.StateId,
                     Pin = data.Pin,
                     Email = data.Email,
                     Mobile = data.Mobile,
                     PartyTypes = data.PartyTypes,
                     CountryName = data.Country != null ? data.Country.CountryName : null,
                     StateName = data.State != null ? data.State.StateName : null,
                     OpeningBalance = data.Account.Ledgers
                        .Where(l => l.Account.OpeningBalanceTrxId == l.TrxId)
                        .Select(l => l.Debit > 0 ? l.Debit : l.Credit)
                        .FirstOrDefault(),
                     OpeningBalanceType = data.Account.Ledgers
                        .Where(l => l.Account.OpeningBalanceTrxId == l.TrxId)
                        .Select(l => l.Debit > 0 ? BalanceType.Debit : BalanceType.Credit)
                        .FirstOrDefault()

                 }).ToListAsync();
        }

        public async Task<ResponseDto> AddPartyAsync(PartyRequestDto partyDto)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var acctype = await _context.AccountTypes.FirstOrDefaultAsync(x => x.AccTypeName == "Sundry Debtors/Creditors");
                if (acctype == null)
                {
                    return new ResponseDto
                    {
                        IsSuccess = false,
                        Message = "Account Type 'Sundry Debtors/Creditors' not found."
                    };
                }
                Guid TrxId = Guid.NewGuid();
                var account = new AccEntities.Account
                {
                    AccName = partyDto.PartyName,
                    AccTypeId = acctype.AccTypeId,
                    ClientId = partyDto.ClientId,
                    OpeningBalanceTrxId = TrxId,
                    IsActive = true
                };
                await _context.Accounts.AddAsync(account);
                await _context.SaveChangesAsync();
               if (account.AccId == 0)
               {
                 throw new Exception("AccId was not generated after saving Account!");
               }
              // string jsonPartyTypes = JsonSerializer.Serialize(partyDto.PartyTypes);
                var party = new Party
                {
                    ClientId = partyDto.ClientId,
                    AccId = account.AccId,
                    PartyName = partyDto.PartyName,
                    Gstin = partyDto.Gstin,
                    Pan = partyDto.Pan,
                    Addr1 = partyDto.Addr1,
                    Addr2 = partyDto.Addr2,
                    CountryId = partyDto.CountryId,
                    StateId = partyDto.StateId,
                    Pin = partyDto.Pin,
                    Email = partyDto.Email,
                    Mobile = partyDto.Mobile,
                    PartyTypes = partyDto.PartyTypes,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                await _context.Parties.AddAsync(party);
                await _context.SaveChangesAsync();
                var ledger = new AccEntities.Ledger
                {
                    AccId = account.AccId,
                    YearId = partyDto.YearId,
                    TrxId = TrxId,
                    TrxDate = DateTime.UtcNow,
                    Debit = partyDto.OpeningBalanceType == BalanceType.Debit ? partyDto.OpeningBalance : 0,
                    Credit = partyDto.OpeningBalanceType == BalanceType.Credit ? partyDto.OpeningBalance : 0,
                    Narration = "Opening Balance",
                };
                await _context.Ledgers.AddAsync(ledger);
                await _context.SaveChangesAsync();
                await transaction.CommitAsync();
                return new ResponseDto { IsSuccess = true, Message = "Party added successfully." };
            }
            catch (Exception ex)
            {
                // Rollback transaction if anything fails 
                await transaction.RollbackAsync();
                return new ResponseDto { IsSuccess = false, Message = $"Error adding party: {ex.Message}" };
            }
        }

        public async Task<ResponseDto> UpdatePartyAsync(PartyUpdateRequestDto party)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var existingParty = await _context.Parties.FirstOrDefaultAsync(p=>p.PartyId==party.PartyId);
                if (existingParty == null)
                {
                    return new ResponseDto
                    {
                        IsSuccess = false,
                        Message = "Party not found."
                    };
                }

                // Explicitly load Account navigation property
                // await _context.Entry(existingParty).Reference(x => x.Account).LoadAsync();
               // string jsonPartyTypes = JsonSerializer.Serialize(party.PartyTypes);

                existingParty.PartyName = party.PartyName;
                existingParty.Gstin = party.Gstin;
                existingParty.Pan = party.Pan;
                existingParty.Addr1 = party.Addr1;
                existingParty.Addr2 = party.Addr2;
               existingParty.Email = party.Email;
               existingParty.Pin = party.Pin;           
                 existingParty.Mobile = party.Mobile;
                existingParty.CountryId = party.CountryId;
                existingParty.StateId = party.StateId;
                existingParty.PartyTypes = party.PartyTypes;
                existingParty.UpdatedAt = DateTime.SpecifyKind(DateTime.UtcNow, DateTimeKind.Utc);
                existingParty.CreatedAt = DateTime.SpecifyKind(existingParty.CreatedAt, DateTimeKind.Utc);
                
                //_context.Entry(existingParty).CurrentValues.SetValues(party); // Always refresh UpdatedAt existingParty.UpdatedAt = DateTime.UtcNow;
                await _context.SaveChangesAsync();

                // Update Ledger if Account and OpeningBalanceTrxId exist
                var account = await _context.Accounts.FirstOrDefaultAsync(a => a.AccId == existingParty.AccId);
                if (account == null)
                {
                    return new ResponseDto
                    {
                        IsSuccess = false,
                        Message = "Associated Account not found."
                    };
                }
                if ( account.OpeningBalanceTrxId != null)
                {
                    var ledger = await _context.Ledgers
                        .FirstOrDefaultAsync(l => l.AccId == existingParty.AccId && l.TrxId == account.OpeningBalanceTrxId);
                    if (ledger != null)
                    {
                        ledger.Debit = party.OpeningBalanceType == BalanceType.Debit ? party.OpeningBalance : 0;
                        ledger.Credit = party.OpeningBalanceType == BalanceType.Credit ? party.OpeningBalance : 0;
                       // _context.Ledgers.Update(ledger);
                        await _context.SaveChangesAsync();
                    }
                }

                await transaction.CommitAsync();
                return new ResponseDto
                {
                    IsSuccess = true,
                    Message = "Party updated successfully."
                };
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                return new ResponseDto
                {
                    IsSuccess = false,
                    Message = $"Error updating party: {ex.Message}"
                };
            }
        }

        
    }
}