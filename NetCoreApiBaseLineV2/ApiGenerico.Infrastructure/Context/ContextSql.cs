using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using ApiGenerico.Domain.Models;

namespace ApiGenerico.Infrastructure.Context
{
    public class ContextSql : DbContext
    {
        private readonly IConfiguration Config;

        public ContextSql(DbContextOptions<ContextSql> options, IConfiguration config) : base(options)
        {
            Config = config;
        }
        
        public DbSet<State> States { get; set; }
        public DbSet<TaskItem> TaskItems { get; set; }

        public async Task CommitAsync()
        {
            await SaveChangesAsync().ConfigureAwait(false);
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            Seeders.StatesSeeder.Seed(modelBuilder);
            Seeders.TaskItemsSeeder.Seed(modelBuilder);
        }
    }
}
