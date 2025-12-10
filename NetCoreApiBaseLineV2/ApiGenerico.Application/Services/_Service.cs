// Archivo: _Service.cs
using ApiGenerico.Domain.Models.Dto;
using ApiGenerico.Infrastructure.Context;
using ApiGenerico.Infrastructure.Repositories._UnitOfWork;
using ApiGenerico.Infrastructure.Repositories.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace ApiGenerico.Application.Services
{
    public class _Service
    {
        private readonly string _Cnx;

        public _Service(string BaseCnx)
        {
            _Cnx = BaseCnx ?? throw new ArgumentNullException(nameof(BaseCnx));
        }

        protected virtual string ListParametersToStringParameter(List<int> list)
        {
            if (list == null || list.Count == 0) return string.Empty;
            return string.Join(",", list);
        }

        protected TResult WrapExecute<TResult, TRepository>(Func<TRepository, IUnitOfWork, TResult> exWp)
            where TRepository : IRepository, new()
            where TResult : ResultOperation, new()
        {
            TResult result = new TResult();
            using (var ctx = new ContextFactory(_Cnx))
            {
                try
                {
                    var repo = new TRepository();
                    repo.SetUnitOfWork(ctx.UnitOfWork);
                    result = exWp(repo, ctx.UnitOfWork);
                }
                catch (Exception ex)
                {
                    result.stateOperation = false;
                    result.MessageExceptionTechnical = BuildExceptionDetails(ex);
                }
            }
            return result;
        }

        protected TResult WrapExecuteTrans<TResult, TRepository>(Func<TRepository, IUnitOfWork, TResult> exWp)
            where TRepository : IRepository, new()
            where TResult : ResultOperation, new()
        {
            TResult result = new TResult();
            using (var ctx = new ContextFactory(_Cnx))
            {
                try
                {
                    ctx.UnitOfWork.Begin(); // Asegúrate de que UnitOfWork tenga este método

                    var repo = new TRepository();
                    repo.SetUnitOfWork(ctx.UnitOfWork);
                    result = exWp(repo, ctx.UnitOfWork);

                    if (!result.RollBack)
                    {
                        ctx.UnitOfWork.Commit();
                    }
                    else
                    {
                        ctx.UnitOfWork.Rollback();
                    }
                }
                catch (Exception ex)
                {
                    ctx.UnitOfWork.Rollback();
                    result.stateOperation = false;
                    result.MessageExceptionTechnical = BuildExceptionDetails(ex);
                }
            }
            return result;
        }

        private static string BuildExceptionDetails(Exception ex)
        {
            var sb = new StringBuilder();
            sb.AppendLine($"Message: {ex.Message}");
            sb.AppendLine($"StackTrace: {ex.StackTrace}");
            if (ex.InnerException != null)
            {
                sb.AppendLine($"InnerException Message: {ex.InnerException.Message}");
                sb.AppendLine($"InnerException StackTrace: {ex.InnerException.StackTrace}");
            }
            return sb.ToString();
        }
    }
}