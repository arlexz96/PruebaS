using ApiGenerico.Domain.Models.Dto.Requests;
using ApiGenerico.Domain.Models.Dto.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Infrastructure.Repositories.Interfaces
{
    public interface IStatesRepository
    {
        #region GET
        List<AllStatesResponse> GetAllStates();
        List<AllStatesResponse> GetStatusById(int Id);
        bool VerifyIfStatusExist(string name);
        #endregion

        #region POST
        bool PostcreateStatus(CreateStatusRequest CreateData);
        #endregion

        #region PUT
        bool UpdateStatus(UpdateStatusRequest Data);
        #endregion

        #region DELETE
        bool DeleteStatus(int Id);
        #endregion
    }
}
