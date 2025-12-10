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
    public interface IStatesService
    {
        #region GET
        ResultOperation<StatesResponse> GetAllStates(QueryFilter entity);
        ResultOperation<StatesResponse> GetStatusById(QueryFilter entity, int Id);
        #endregion

        #region POST
        ResultOperation<bool> CreateStatus(CreateStatusRequest CreateData);
        #endregion

        #region PUT
        ResultOperation<bool> UpdateStatus(UpdateStatusRequest Data);
        #endregion

        #region DELETE
        ResultOperation<bool> DeleteStatus(int id);
        #endregion
    }
}
