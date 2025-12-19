using ApiGenerico.Domain.Entities.CustomEntities;
using ApiGenerico.Domain.Models;
using ApiGenerico.Domain.Models.Dto;
using ApiGenerico.Domain.Models.Dto.Requests;
using ApiGenerico.Domain.Models.Farma.SP;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Models.Dto;
using Newtonsoft.Json;

namespace ApiGenerico.WebAPI.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : BaseController
    {
        private readonly IConfiguration _configuration;
        public TasksController(IServiceProvider serviceProvider, IOptions<SectionConfiguration> configuration, IConfiguration configurationSettings)
            : base(serviceProvider, configuration)
        {
            _configuration = configurationSettings;
        }

        #region GET
        [HttpGet]
        [Route("GetAllTasks")]
        [ProducesResponseType(200, Type = typeof(PagedList<TaskItem>))]

        public ActionResult<ResultOperation<List<TaskItem>>> GetAllTasks([FromQuery] QueryFilter entity, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");
                var response = _tasksService.GetAllTasks(entity);
                if (!response.stateOperation)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, response);
                }
                if (!string.IsNullOrEmpty(response.MessageResult))
                {
                    return Ok(response.MessageResult);
                }

                var result = new
                {
                    metadata = new
                    {
                        response.Result.PagedAllTasks.TotalCount,
                        response.Result.PagedAllTasks.PageSize,
                        CurrentPage = response.Result.PagedAllTasks.CurrentPage == 0 ? 1 : entity.PageNumber,
                        response.Result.PagedAllTasks.TotalPages,
                        response.Result.PagedAllTasks.HasNextPage,
                        response.Result.PagedAllTasks.HasPreviousPage
                    },
                    data = response.Result.PagedAllTasks
                };

                Response.Headers.Add("Pagination", JsonConvert.SerializeObject(result.metadata));

                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(ex.Message);
            }
            catch (SecurityTokenException ex)
            {
                return Unauthorized($"Token inválido: {ex.Message}");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error al procesar la solicitud: {ex.Message}");
            }
        }

        [HttpGet]
        [Route("GetTaskById")]
        [ProducesResponseType(200, Type = typeof(PagedList<TaskItem>))]
        public ActionResult<ResultOperation<List<TaskItem>>> GetTaskById([FromQuery] int IdTask, [FromQuery] QueryFilter entity, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");
                var response = _tasksService.GetTaskById(entity, IdTask);
                if (!response.stateOperation)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, response);
                }
                if (!string.IsNullOrEmpty(response.MessageResult))
                {
                    return Ok(response.MessageResult);
                }

                var result = new
                {
                    metadata = new
                    {
                        response.Result.PagedAllTasks.TotalCount,
                        response.Result.PagedAllTasks.PageSize,
                        CurrentPage = response.Result.PagedAllTasks.CurrentPage == 0 ? 1 : entity.PageNumber,
                        response.Result.PagedAllTasks.TotalPages,
                        response.Result.PagedAllTasks.HasNextPage,
                        response.Result.PagedAllTasks.HasPreviousPage
                    },
                    data = response.Result.PagedAllTasks
                };

                Response.Headers.Add("Pagination", JsonConvert.SerializeObject(result.metadata));

                return Ok(result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(ex.Message);
            }
            catch (SecurityTokenException ex)
            {
                return Unauthorized($"Token inválido: {ex.Message}");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error al procesar la solicitud: {ex.Message}");
            }
        }
        #endregion

        #region POST
        [HttpPost]
        [Route("CreateTask")]
        [ProducesResponseType(200, Type = typeof(PagedList<TaskItem>))]
        public ActionResult<ResultOperation<List<TaskItem>>> CreateTask([FromBody] CreateTaskRequest CreateData, [FromHeader] string Authorization)
        {
            var tokenString = ValidateAuthorizationHeader(Authorization);
            var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
            ValidateRole(token, "Administrador");
            var response = _tasksService.CreateTask(CreateData);
            if (!response.stateOperation)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, response);
            }
            return Ok(new
            {
                Status = response.Result,
                Message = "Task created sucessfully"
            });
        }
        #endregion

        #region PUT
        [HttpPut]
        [Route("UpdateTask")]
        [ProducesResponseType(200, Type = typeof(bool))]
        public ActionResult<ResultOperation<bool>> UpdateTask([FromBody] UpdateTaskRequest UpdateData, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");

                var response = _tasksService.UpdateTask(UpdateData);
                if (!response.stateOperation)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, response);
                }

                if (!string.IsNullOrEmpty(response.MessageResult))
                {
                    return Ok(response.MessageResult);
                }

                return Ok(response.Result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(ex.Message);
            }
            catch (SecurityTokenException ex)
            {
                return Unauthorized($"Token inválido: {ex.Message}");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error al procesar la solicitud: {ex.Message}");
            }
        }
        #endregion

        #region DELETE
        [HttpDelete]
        [Route("DeleteTask")]
        [ProducesResponseType(200, Type = typeof(bool))]
        public ActionResult<ResultOperation<bool>> DeleteTask([FromQuery] int IdTask, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");

                var response = _tasksService.DeleteTask(IdTask);
                if (!response.stateOperation)
                    return StatusCode(StatusCodes.Status500InternalServerError, response);

                if (!string.IsNullOrEmpty(response.MessageResult))
                    return Ok(response.MessageResult);

                return Ok(response.Result);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(ex.Message);
            }
            catch (SecurityTokenException ex)
            {
                return Unauthorized($"Token inválido: {ex.Message}");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error al procesar la solicitud: {ex.Message}");
            }
        }
        #endregion
    }
}
