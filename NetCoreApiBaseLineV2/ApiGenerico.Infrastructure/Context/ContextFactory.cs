using ApiGenerico.Infrastructure.Repositories._UnitOfWork;
using System;
using System.Data;

namespace ApiGenerico.Infrastructure.Context
{
    public sealed class ContextFactory : IDisposable
    {
        private IDbConnection _connection = null;
        private UnitOfWork _unitOfWork = null;
        private bool _openConnection;

        public ContextFactory(string cnx, bool openConnection = true)
        {
            _openConnection = openConnection;
            if (_openConnection)
            {
                _connection = new ConnectionFactory().GetOpenConnection(cnx, openConnection);
                _unitOfWork = new UnitOfWork(_connection);
            }
        }

        public UnitOfWork UnitOfWork => _unitOfWork;

        public void Dispose()
        {
            _unitOfWork?.Dispose();
            _connection?.Dispose();
        }
    }
}