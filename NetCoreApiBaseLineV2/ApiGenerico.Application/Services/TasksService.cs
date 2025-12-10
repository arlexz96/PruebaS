using ApiGenerico.Application.Services.Interfaces;
using ApiGenerico.Domain.Entities.CustomEntities;
using ApiGenerico.Domain.Models;
using ApiGenerico.Domain.Models.Dto;
using ApiGenerico.Domain.Models.Dto.Requests;
using ApiGenerico.Domain.Models.Dto.Responses;
using ApiGenerico.Domain.Models.Farma.SP;
using ApiGenerico.Infrastructure.Repositories;
using Microsoft.Extensions.Options;
using Models.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static Dapper.SqlMapper;

namespace ApiGenerico.Application.Services
{
    public class TasksService : _Service, ITasksService
    {
        private readonly SectionConfiguration _config;
        public TasksService(IOptions<ConnectionStrings> connectionStrings, IOptions<SectionConfiguration> Config) : base(connectionStrings.Value.Connetion)
        {
            _config = Config.Value;
        }

        #region GET
        public ResultOperation<TasksResponse> GetAllTasks(QueryFilter entity)
        {
            var Response = WrapExecuteTrans<ResultOperation<TasksResponse>, TasksRepository>((repo, uow) =>
            {
                var rst = new ResultOperation<TasksResponse>();
                var TasksList = new List<AllTasksResponse>();
                try
                {
                    TasksList = repo.GetAllTasks();
                    if (TasksList.Count == 0)
                    {
                        rst.MessageResult = "El Stored procedure no retorno resultados";
                    }
                    var response = PagedList<AllTasksResponse>.Create(TasksList, entity.PageNumber, 100000);
                    rst.Result = new TasksResponse { PagedAllTasks = response };
                    rst.stateOperation = true;
                }
                catch (Exception err)
                {
                    rst.RollBack = true;
                    rst.stateOperation = false;
                    rst.MessageExceptionTechnical = err.Message + Environment.NewLine + err.StackTrace;
                }
                return rst;
            });
            return Response;
        }

        public ResultOperation<TasksResponse> GetTaskById(QueryFilter entity, int Id)
        {
            var Response = WrapExecuteTrans<ResultOperation<TasksResponse>, TasksRepository>((repo, uow) =>
            {
                var rst = new ResultOperation<TasksResponse>();
                var TasksList = new List<AllTasksResponse>();
                try
                {
                    TasksList = repo.GetTaskById(Id);
                    if (TasksList.Count == 0)
                    {
                        rst.MessageResult = "El Stored procedure no retorno resultados";
                    }
                    var response = PagedList<AllTasksResponse>.Create(TasksList, entity.PageNumber, 100000);
                    rst.Result = new TasksResponse { PagedAllTasks = response };
                    rst.stateOperation = true;
                }
                catch (Exception err)
                {
                    rst.RollBack = true;
                    rst.stateOperation = false;
                    rst.MessageExceptionTechnical = err.Message + Environment.NewLine + err.StackTrace;
                }
                return rst;
            });
            return Response;
        }
        #endregion

        #region POST
        public ResultOperation<bool> CreateTask(CreateTaskRequest CreateData)
        {
            var result =
                WrapExecuteTrans<ResultOperation<bool>, TasksRepository>((repo, uow) =>
                {
                    var rst = new ResultOperation<bool>();

                    try
                    {
                        rst.Result = repo.PostcreateTaks(CreateData);
                        rst.stateOperation = true;
                    }
                    catch (Exception err)
                    {
                        rst.RollBack = true;
                        rst.stateOperation = false;
                        rst.MessageExceptionTechnical = err.Message + Environment.NewLine + err.StackTrace;
                    }

                    return rst;
                });

            return result;
        }
        #endregion

        #region PUT
        public ResultOperation<bool> UpdateTask(UpdateTaskRequest Data)
        {
            var result = WrapExecuteTrans<ResultOperation<bool>, TasksRepository>((repo, uow) =>
            {
                var rst = new ResultOperation<bool>();

                try
                {
                    rst.Result = repo.UpdateTask(Data);
                    rst.stateOperation = true;
                }
                catch (Exception ex)
                {
                    rst.RollBack = true;
                    rst.stateOperation = false;
                    rst.MessageExceptionTechnical = $"{ex.Message}{Environment.NewLine}{ex.StackTrace}";
                }

                return rst;
            });

            return result;
        }
        #endregion

        #region DELETE
        public ResultOperation<bool> DeleteTask(int id)
        {
            var result =
                WrapExecuteTrans<ResultOperation<bool>, TasksRepository>((repo, uow) =>
                {
                    var rst = new ResultOperation<bool>();

                    try
                    {
                        rst.Result = repo.DeleteTask(id);
                        rst.stateOperation = true;
                    }
                    catch (Exception err)
                    {
                        rst.RollBack = true;
                        rst.stateOperation = false;
                        rst.MessageExceptionTechnical = err.Message + Environment.NewLine + err.StackTrace;
                    }

                    return rst;
                });

            return result;
        }
        #endregion
    }
}
