using ApiGenerico.Domain.Models.Dto.Requests;
using ApiGenerico.Domain.Models.Dto.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Infrastructure.Repositories.Interfaces
{
    public interface ITasksRepository
    {
        #region GET
        List<AllTasksResponse> GetAllTasks();
        List<AllTasksResponse> GetTaskById(int Id);
        #endregion

        #region POST
        bool PostcreateTaks(CreateTaskRequest CreateData);
        #endregion

        #region PUT
        bool UpdateTask(UpdateTaskRequest Data);
        #endregion

        #region DELETE
        bool DeleteTask(int Id);
        #endregion
    }
}
