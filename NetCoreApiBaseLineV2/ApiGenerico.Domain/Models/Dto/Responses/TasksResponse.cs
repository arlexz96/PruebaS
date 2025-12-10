using ApiGenerico.Domain.Entities.CustomEntities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Domain.Models.Dto.Responses
{
    public class TasksResponse
    {
        public PagedList<AllTasksResponse> PagedAllTasks { get; set; }
    }
}
