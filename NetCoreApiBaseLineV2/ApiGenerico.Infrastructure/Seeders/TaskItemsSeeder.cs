using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ApiGenerico.Domain.Models;

namespace ApiGenerico.Infrastructure.Seeders
{
    public class TaskItemsSeeder
    {
        public static void Seed(ModelBuilder modelbuilder) 
        {
            modelbuilder.Entity<TaskItem>().HasData(
                new TaskItem
                {
                    Id = 1,
                    Title = "Programar",
                    Description = "Practicar programacion",
                    DueDate = DateTime.UtcNow.AddDays(7),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    StateId = 1
                },
                new TaskItem
                {
                    Id = 2,
                    Title = "Nadar",
                    Description = "Ir a nadar",
                    DueDate = DateTime.UtcNow.AddDays(14),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    StateId = 2
                },
                new TaskItem
                {
                    Id = 3,
                    Title = "Gym",
                    Description = "Ir al gym a las 6",
                    DueDate = DateTime.UtcNow.AddDays(21),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    StateId = 3
                }
                );
        }
    }
}
