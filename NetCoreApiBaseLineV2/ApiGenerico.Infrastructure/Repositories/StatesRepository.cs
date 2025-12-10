using ApiGenerico.Domain.Models.Dto.Requests;
using ApiGenerico.Domain.Models.Dto.Responses;
using ApiGenerico.Infrastructure.Repositories.Interfaces;
using Dapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Infrastructure.Repositories
{
    public class StatesRepository : Repository, IStatesRepository
    {
        #region GET
        public List<AllStatesResponse> GetAllStates()
        {
            var status = GetDataListOfProcedure<AllStatesResponse>("Sp_GetAllStates");
            return status;
        }

        public List<AllStatesResponse> GetStatusById(int Id)
        {
            var prms = new DynamicParameters();
            prms.Add("@Id", Id);
            var status = GetDataListOfProcedure<AllStatesResponse>("Sp_GetStatusById", prms);
            return status;
        }

        public bool VerifyIfStatusExist(string name)
        {
            var prms = new DynamicParameters();
            prms.Add("@Name", name);
            var status = GetDataOfProcedure<int>("Sp_VerifyIfStatusExist", prms);
            return status > 0 ? true : false;
        }
        #endregion

        #region POST
        public bool PostcreateStatus(CreateStatusRequest CreateData)
        {
            var Exist = VerifyIfStatusExist(CreateData.Name);
            if(!Exist)
            {
                var prms = new DynamicParameters();
                prms.Add("Name", CreateData.Name);
                prms.Add("CreatedAt", DateTime.Now);
                prms.Add("UpdatedAt", null);
                var response = GetDataOfProcedure<int>("Sp_CreateState", prms) > 0 ? true : false;
                return response;
            }
            return false;
        }
        #endregion

        #region PUT
        public bool UpdateStatus(UpdateStatusRequest Data)
        {
            var prms = new DynamicParameters();
            prms.Add("Id", Data.Id);
            prms.Add("Name", Data.Name);
            prms.Add("CreatedAt", Data.CreatedAt);
            prms.Add("UpdatedAt", Data.UpdatedAt);

            var response = GetDataOfProcedure<int>("Sp_UpdateStatus", prms) > 0 ? true : false;
            return response;
        }
        #endregion

        #region DELETE
        public bool DeleteStatus(int Id)
        {
            var prms = new DynamicParameters();
            prms.Add("StateId", Id);
            var response = GetDataOfProcedure<int>("Sp_DeleteState", prms) > 0 ? true : false;
            return response;
        }
        #endregion
    }
}
