using ApiGenerico.Domain.Models.Dto.Responses;
using ApiGenerico.Domain.Models.Dto;
using Models.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ApiGenerico.Domain.Models.Dto.Requests;

namespace ApiGenerico.Application.Services.Interfaces
{
    public interface ITasksService
    {
        #region GET
        ResultOperation<TasksResponse> GetAllTasks(QueryFilter entity);
        ResultOperation<TasksResponse> GetTaskById(QueryFilter entity, int Id);
        #endregion

        #region POST
        ResultOperation<bool> CreateTask(CreateTaskRequest CreateData);
        #endregion

        #region PUT
        ResultOperation<bool> UpdateTask(UpdateTaskRequest Data);
        #endregion

        #region DELETE
        ResultOperation<bool> DeleteTask(int id);
        #endregion
    }
}
