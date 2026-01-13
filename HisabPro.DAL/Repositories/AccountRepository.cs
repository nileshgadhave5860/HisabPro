namespace HisabPro.DAL.Repositories
{
    public class AccountRepository
    {
        private readonly HisabProDbContext _context;

        public AccountRepository(HisabProDbContext context)
        {
            _context = context;
        }

        // Add methods to interact with Account entities in the database
    }
}