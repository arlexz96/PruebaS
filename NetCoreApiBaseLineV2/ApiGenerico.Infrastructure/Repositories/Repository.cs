// Archivo: Repository.cs
using Dapper;
using ApiGenerico.Infrastructure.Repositories._UnitOfWork;
using ApiGenerico.Infrastructure.Repositories.Interfaces;
using System;
using System.Collections.Generic;

namespace ApiGenerico.Infrastructure.Repositories
{
    public class Repository : IRepository
    {
        protected const string _errUnitOfWork = "No hay un objeto de conexión presente en la transacción actual.";
        protected IUnitOfWork _unitOfWork { get; set; }

        #region Constructor

        public Repository() { }

        public Repository(IUnitOfWork unitOfWork)
        {
            this._unitOfWork = unitOfWork;
        }

        #endregion Constructor

        #region Métodos

        public void SetUnitOfWork(IUnitOfWork uow)
        {
            this._unitOfWork = uow;
        }

        public T Get<T>(string query, DynamicParameters @params = null)
        {
            if (_unitOfWork == null)
                throw new NullReferenceException(_errUnitOfWork);

            return _unitOfWork.Connection.QueryFirstOrDefault<T>(query, @params, transaction: _unitOfWork.Transaction);
        }

        public T Get<T>(string query) => Get<T>(query, null);

        public DateTime GetServerDate()
        {
            return this.Get<DateTime>("SELECT CURRENT_TIMESTAMP", null);
        }

        public List<T> GetList<T>(string query, DynamicParameters @params = null)
        {
            if (_unitOfWork == null)
                throw new NullReferenceException(_errUnitOfWork);

            return _unitOfWork.Connection.Query<T>(query, @params, transaction: _unitOfWork.Transaction).AsList();
        }

        public List<dynamic> GetList(string query, DynamicParameters @params = null)
        {
            if (_unitOfWork == null)
                throw new NullReferenceException(_errUnitOfWork);

            return _unitOfWork.Connection.Query(query, @params, transaction: _unitOfWork.Transaction).AsList();
        }

        public List<T> GetList<T>(string query) => GetList<T>(query, null);

        public T GetDataOfProcedure<T>(string query, DynamicParameters @params = null)
        {
            if (_unitOfWork == null)
                throw new NullReferenceException(_errUnitOfWork);

            return _unitOfWork.Connection.QueryFirstOrDefault<T>(
                query, @params,
                transaction: _unitOfWork.Transaction,
                commandType: System.Data.CommandType.StoredProcedure);
        }

        public T GetDataOfProcedure<T>(string query) => GetDataOfProcedure<T>(query, null);

        public List<T> GetDataListOfProcedure<T>(string query, DynamicParameters @params = null)
        {
            if (_unitOfWork == null)
                throw new NullReferenceException(_errUnitOfWork);

            return _unitOfWork.Connection.Query<T>(
                query, @params,
                transaction: _unitOfWork.Transaction,
                commandType: System.Data.CommandType.StoredProcedure).AsList();
        }

        public List<T> GetDataListOfProcedure<T>(string query) => GetDataListOfProcedure<T>(query, null);

        public bool GetExists(string tabla, string where, DynamicParameters @params = null)
        {
            try
            {
                string sql = $"SELECT EXISTS(SELECT 1 FROM {tabla} WHERE {where})";
                return this.Get<bool>(sql, @params);
            }
            catch
            {
                return false;
            }
        }

        public int Execute(string query, DynamicParameters @params = null)
        {
            if (_unitOfWork == null)
                throw new NullReferenceException(_errUnitOfWork);

            return _unitOfWork.Connection.Execute(query, @params, transaction: _unitOfWork.Transaction);
        }

        #endregion Métodos
    }
}