using System;
using System.Data.Common;
using Microsoft.Data.SqlClient;
using MySqlConnector;
using ApiGenerico.Utils.Security;

namespace ApiGenerico.Infrastructure.Context
{
    public class ConnectionFactory
    {
        public DbConnection GetOpenConnection(string cnx, bool openConnection = true)
        {
            var decryptedCnx = new EncryptionService().Decrypt(cnx);
            DbConnection connection;

            if (IsMySqlConnection(decryptedCnx))
            {
                connection = new MySqlConnection(decryptedCnx);
            }
            else
            {
                connection = new SqlConnection(decryptedCnx);
            }

            SetNameApp(connection);

            if (openConnection)
                connection.Open();

            return connection;
        }

        private static bool IsMySqlConnection(string connectionString)
        {
            // Detectar por palabras clave comunes en MySQL
            return connectionString.Contains("database=") ||
                   connectionString.Contains("server=") ||
                   connectionString.Contains("uid=") ||
                   connectionString.Contains("port=");
        }

        private static void SetNameApp(DbConnection connection)
        {
            if (connection == null) return;

            var builder = new DbConnectionStringBuilder { ConnectionString = connection.ConnectionString };

            if (!builder.ContainsKey("App"))
            {
                builder.Add("App", "ApiTableroPowerBiFepep");
            }

            if (connection is SqlConnection)
            {
                if (!builder.ContainsKey("Trust Server Certificate"))
                {
                    builder.Add("Trust Server Certificate", "true");
                }
            }
        }
    }
}