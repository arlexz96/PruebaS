using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Domain.Models.Dto.Responses
{
    public class AllTasksResponse
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public DateTime DueDate { get; set;  }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public StateResponse State { get; set; }
    }

    public class StateResponse
    {
        public int StateId { get; set; }
        public string StateName { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class AllTasksTmp
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public DateTime DueDate { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public int StateId { get; set; }
        public string StateName { get; set; }
        public DateTime StateCreatedAt { get; set; }
        public DateTime StateUpdatedAt { get; set; }
    }
}
