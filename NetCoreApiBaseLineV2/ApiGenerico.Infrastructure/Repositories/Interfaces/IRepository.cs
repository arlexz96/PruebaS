using Dapper;
using ApiGenerico.Infrastructure.Repositories._UnitOfWork;
using System;
using System.Collections.Generic;

namespace ApiGenerico.Infrastructure.Repositories.Interfaces
{
    /// <summary>
    /// Interfaz base para operaciones de acceso a datos utilizando Dapper.
    /// Compatible con múltiples motores (SQL Server, MySQL, etc.).
    /// </summary>
    public interface IRepository
    {
        /// <summary>
        /// Establece la unidad de trabajo (conexión y transacción actuales).
        /// </summary>
        /// <param name="uow">Instancia de IUnitOfWork</param>
        void SetUnitOfWork(IUnitOfWork uow);

        /// <summary>
        /// Ejecuta una consulta y devuelve un solo valor tipado (primera fila, primera columna).
        /// </summary>
        /// <typeparam name="T">Tipo esperado del resultado</typeparam>
        /// <param name="query">Consulta SQL o nombre de SP</param>
        /// <returns>Resultado tipado o default(T)</returns>
        T Get<T>(string query);

        /// <summary>
        /// Ejecuta una consulta con parámetros y devuelve un solo valor tipado.
        /// </summary>
        /// <typeparam name="T">Tipo esperado del resultado</typeparam>
        /// <param name="query">Consulta SQL o nombre de SP</param>
        /// <param name="params">Parámetros dinámicos</param>
        /// <returns>Resultado tipado o default(T)</returns>
        T Get<T>(string query, DynamicParameters @params);

        /// <summary>
        /// Ejecuta una consulta y devuelve una lista de objetos tipados.
        /// </summary>
        /// <typeparam name="T">Tipo de los objetos en la lista</typeparam>
        /// <param name="query">Consulta SQL</param>
        /// <returns>Lista de objetos (puede estar vacía)</returns>
        List<T> GetList<T>(string query);

        /// <summary>
        /// Ejecuta una consulta con parámetros y devuelve una lista de objetos tipados.
        /// </summary>
        /// <typeparam name="T">Tipo de los objetos en la lista</typeparam>
        /// <param name="query">Consulta SQL</param>
        /// <param name="params">Parámetros dinámicos</param>
        /// <returns>Lista de objetos (puede estar vacía)</returns>
        List<T> GetList<T>(string query, DynamicParameters @params);

        /// <summary>
        /// Ejecuta un procedimiento almacenado con parámetros y devuelve un solo resultado tipado.
        /// </summary>
        /// <typeparam name="T">Tipo esperado del resultado</typeparam>
        /// <param name="query">Nombre del procedimiento almacenado</param>
        /// <param name="params">Parámetros del SP</param>
        /// <returns>Resultado tipado o default(T)</returns>
        T GetDataOfProcedure<T>(string query, DynamicParameters @params);

        /// <summary>
        /// Ejecuta un procedimiento almacenado sin parámetros y devuelve un solo resultado tipado.
        /// </summary>
        /// <typeparam name="T">Tipo esperado del resultado</typeparam>
        /// <param name="query">Nombre del procedimiento almacenado</param>
        /// <returns>Resultado tipado o default(T)</returns>
        T GetDataOfProcedure<T>(string query);

        /// <summary>
        /// Ejecuta un procedimiento almacenado con parámetros y devuelve una lista de resultados.
        /// </summary>
        /// <typeparam name="T">Tipo de los objetos en la lista</typeparam>
        /// <param name="query">Nombre del procedimiento almacenado</param>
        /// <param name="params">Parámetros del SP</param>
        /// <returns>Lista de objetos (puede estar vacía)</returns>
        List<T> GetDataListOfProcedure<T>(string query, DynamicParameters @params);

        /// <summary>
        /// Ejecuta un procedimiento almacenado sin parámetros y devuelve una lista de resultados.
        /// </summary>
        /// <typeparam name="T">Tipo de los objetos en la lista</typeparam>
        /// <param name="query">Nombre del procedimiento almacenado</param>
        /// <returns>Lista de objetos (puede estar vacía)</returns>
        List<T> GetDataListOfProcedure<T>(string query);

        /// <summary>
        /// Verifica si existe al menos un registro que cumpla con la condición.
        /// </summary>
        /// <param name="tabla">Nombre de la tabla</param>
        /// <param name="where">Condición WHERE (sin la palabra WHERE)</param>
        /// <param name="params">Parámetros dinámicos</param>
        /// <returns>true si existe al menos un registro, false en caso contrario</returns>
        bool GetExists(string tabla, string where, DynamicParameters @params);

        /// <summary>
        /// Ejecuta una instrucción SQL (INSERT, UPDATE, DELETE, etc.) y devuelve el número de filas afectadas.
        /// </summary>
        /// <param name="query">Consulta SQL</param>
        /// <param name="params">Parámetros dinámicos</param>
        /// <returns>Número de filas afectadas</returns>
        int Execute(string query, DynamicParameters @params);

        /// <summary>
        /// Obtiene la fecha y hora actual del servidor de base de datos.
        /// Compatible con SQL Server, MySQL y otros motores.
        /// </summary>
        /// <returns>Fecha y hora actual del servidor</returns>
        DateTime GetServerDate();
    }
}