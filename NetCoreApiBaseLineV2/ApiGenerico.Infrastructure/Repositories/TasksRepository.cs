using ApiGenerico.Infrastructure.Repositories.Interfaces;
using Dapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ApiGenerico.Domain.Models.Dto.Responses;
using ApiGenerico.Domain.Models.Farma.SP;
using ApiGenerico.Domain.Models.Dto.Requests;

namespace ApiGenerico.Infrastructure.Repositories
{
    public class TasksRepository : Repository, ITasksRepository
    {
        #region GET
        public List<AllTasksResponse> GetAllTasks()
        {
            var TasksList = GetDataListOfProcedure<AllTasksTmp>("Sp_GetAllTaskItems");

            var tasks = TasksList.Select(f => new AllTasksResponse
            {
                Id = f.Id,
                Title = f.Title,
                Description = f.Description,
                DueDate = f.DueDate,
                CreatedAt = f.CreatedAt,
                UpdatedAt = f.UpdatedAt,
                State = new StateResponse
                {
                    StateId = f.StateId,
                    StateName = f.StateName,
                    CreatedAt = f.StateCreatedAt,
                    UpdatedAt = f.StateUpdatedAt
                }
            }).ToList();

            return tasks;
        }
        public List<AllTasksResponse> GetTaskById(int Id)
        {
            var prms = new DynamicParameters();
            prms.Add("@TaskId", Id); 
            var response = GetDataListOfProcedure<AllTasksTmp>("Sp_GetTaskById",prms);
            if(response.Count == 0)
                return null;

            var task = response.Select(f => new AllTasksResponse
            {
                Id = f.Id,
                Title = f.Title,
                Description = f.Description,
                DueDate = f.DueDate,
                CreatedAt = f.CreatedAt,
                UpdatedAt = f.UpdatedAt,
                State = new StateResponse
                {
                    StateId = f.StateId,
                    StateName = f.StateName,
                    CreatedAt = f.StateCreatedAt,
                    UpdatedAt = f.StateUpdatedAt
                }
            }).ToList();
            return task;
        }
        #endregion

        #region POST
        public bool PostcreateTaks(CreateTaskRequest CreateData)
        {
            var prms = new DynamicParameters();
            prms.Add("Title", CreateData.Title);
            prms.Add("Description", CreateData.Description);
            prms.Add("DueDate", CreateData.DueDate);
            prms.Add("CreatedAt", DateTime.Now);
            prms.Add("UpdatedAt", null);
            prms.Add("StateId", CreateData.StateId);
            var response = GetDataOfProcedure<int>("Sp_CreateTaskItem", prms) > 0 ? true : false;
            return response;
        }
        #endregion

        #region PUT
        public bool UpdateTask(UpdateTaskRequest Data)
        {
            var prms = new DynamicParameters();
            prms.Add("Id", Data.Id);
            prms.Add("Title", Data.Title);
            prms.Add("Description", Data.Description);
            prms.Add("DueDate", Data.DueDate);
            prms.Add("CreatedAt", Data.CreatedAt);
            prms.Add("UpdatedAt", Data.UpdatedAt);
            prms.Add("StateId", Data.StateId);

            var response = GetDataOfProcedure<int>("Sp_UpdateTaskItem", prms) > 0 ? true : false;
            return response;
        }
        #endregion

        #region DELETE
        public bool DeleteTask(int Id)
        {
            var prms = new DynamicParameters();
            prms.Add("Id", Id);
            var response = GetDataOfProcedure<int>("Sp_DeleteTaskItem", prms) > 0 ? true : false;
            return response;
        }
        #endregion
    }
}
