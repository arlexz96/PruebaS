using ApiGenerico.Domain.Models.Dto.Responses;
using ApiGenerico.Domain.Models.Dto;
using ApiGenerico.Infrastructure.Repositories;
using Models.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ApiGenerico.Application.Services.Interfaces;
using ApiGenerico.Domain.Models;
using Microsoft.Extensions.Options;
using ApiGenerico.Domain.Entities.CustomEntities;
using ApiGenerico.Domain.Models.Dto.Requests;

namespace ApiGenerico.Application.Services
{
    public class StatesService : _Service, IStatesService
    {
        private readonly SectionConfiguration _config;
        public StatesService(IOptions<ConnectionStrings> connectionStrings, IOptions<SectionConfiguration> Config) : base(connectionStrings.Value.Connetion)
        {
            _config = Config.Value;
        }

        #region GET
        public ResultOperation<StatesResponse> GetAllStates(QueryFilter entity)
        {
            var Response = WrapExecuteTrans<ResultOperation<StatesResponse>, StatesRepository>((repo, uow) =>
            {
                var rst = new ResultOperation<StatesResponse>();
                var StatesList = new List<AllStatesResponse>();
                try
                {
                    StatesList = repo.GetAllStates();
                    if (StatesList.Count == 0)
                    {
                        rst.MessageResult = "El Stored procedure no retorno resultados";
                    }
                    var response = PagedList<AllStatesResponse>.Create(StatesList, entity.PageNumber, 100000);
                    rst.Result = new StatesResponse { PagedAllStates = response };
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

        public ResultOperation<StatesResponse> GetStatusById(QueryFilter entity, int Id)
        {
            var Response = WrapExecuteTrans<ResultOperation<StatesResponse>, StatesRepository>((repo, uow) =>
            {
                var rst = new ResultOperation<StatesResponse>();
                var StatusList = new List<AllStatesResponse>();
                try
                {
                    StatusList = repo.GetStatusById(Id);
                    if (StatusList.Count == 0)
                    {
                        rst.MessageResult = "El Stored procedure no retorno resultados";
                    }
                    var response = PagedList<AllStatesResponse>.Create(StatusList, entity.PageNumber, 100000);
                    rst.Result = new StatesResponse { PagedAllStates = response };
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
        public ResultOperation<bool> CreateStatus(CreateStatusRequest CreateData)
        {
            var result =
                WrapExecuteTrans<ResultOperation<bool>, StatesRepository>((repo, uow) =>
                {
                    var rst = new ResultOperation<bool>();

                    try
                    {
                        rst.Result = repo.PostcreateStatus(CreateData);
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
        public ResultOperation<bool> UpdateStatus(UpdateStatusRequest Data)
        {
            var result = WrapExecuteTrans<ResultOperation<bool>, StatesRepository>((repo, uow) =>
            {
                var rst = new ResultOperation<bool>();

                try
                {
                    rst.Result = repo.UpdateStatus(Data);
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
        public ResultOperation<bool> DeleteStatus(int id)
        {
            var result =
                WrapExecuteTrans<ResultOperation<bool>, StatesRepository>((repo, uow) =>
                {
                    var rst = new ResultOperation<bool>();

                    try
                    {
                        rst.Result = repo.DeleteStatus(id);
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
