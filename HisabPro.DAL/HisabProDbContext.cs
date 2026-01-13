using Microsoft.EntityFrameworkCore;
using HisabPro.DAL.Entities;

namespace HisabPro.DAL;

public class HisabProDbContext : DbContext
{
    public HisabProDbContext(DbContextOptions<HisabProDbContext> options) : base(options)
    {
    }

    // DbSets
    public DbSet<Client> Clients { get; set; }
    public DbSet<Role> Roles { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Module> Modules { get; set; }
    public DbSet<Section> Sections { get; set; }
    public DbSet<Menu> Menus { get; set; }
    public DbSet<YearMaster> YearMasters { get; set; }
     public DbSet<Country> Countries { get; set; }
    public DbSet<State> States { get; set; }
    public DbSet<Party> Parties { get; set; }

    // acc
    public DbSet<AccEntities.Account> Accounts { get; set; }
    public DbSet<AccEntities.AccountType> AccountTypes { get; set; }
    public DbSet<AccEntities.Ledger> Ledgers { get; set; }

    public DbSet<PartyType> PartyTypes { get; set; }
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        
        base.OnModelCreating(modelBuilder);
    }
}
