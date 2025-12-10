using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ApiGenerico.Domain.Models;


namespace ApiGenerico.Infrastructure.Seeders
{
    public class StatesSeeder
    {
        public static void Seed(ModelBuilder modelbuilder)
        {
            modelbuilder.Entity<State>().HasData(
                new State
                {
                    Id = 1,
                    Name = "Pendiente",
                    CreatedAt = DateTime.UtcNow
                },
                new State
                {
                    Id = 2,
                    Name = "En Progreso",
                    CreatedAt = DateTime.UtcNow
                },
                new State
                {
                    Id = 3,
                    Name = "Completado",
                    CreatedAt = DateTime.UtcNow
                }
            );
        }
    }
}
