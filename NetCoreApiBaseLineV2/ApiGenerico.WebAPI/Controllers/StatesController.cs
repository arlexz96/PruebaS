using ApiGenerico.Domain.Models.Dto;
using ApiGenerico.Domain.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Models.Dto;
using ApiGenerico.Domain.Models.Dto.Responses;
using Microsoft.Extensions.Options;
using ApiGenerico.Domain.Models.Dto.Requests;
using Microsoft.IdentityModel.Tokens;
using Newtonsoft.Json;

namespace ApiGenerico.WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StatesController : BaseController
    {
        private readonly IConfiguration _configuration;
        public StatesController(IServiceProvider serviceProvider, IOptions<SectionConfiguration> configuration, IConfiguration configurationSettings)
            : base(serviceProvider, configuration)
        {
            _configuration = configurationSettings;
        }

        #region GET
        [HttpGet]
        [Route("GetAllStates")]
        [ProducesResponseType(200, Type = typeof(List<AllStatesResponse>))]
        public ActionResult<ResultOperation<List<AllStatesResponse>>> GetAllStates([FromQuery] QueryFilter entity, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");
                var response = _statesService.GetAllStates(entity);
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
                        response.Result.PagedAllStates.TotalCount,
                        response.Result.PagedAllStates.PageSize,
                        CurrentPage = response.Result.PagedAllStates.CurrentPage == 0 ? 1 : entity.PageNumber,
                        response.Result.PagedAllStates.TotalPages,
                        response.Result.PagedAllStates.HasNextPage,
                        response.Result.PagedAllStates.HasPreviousPage
                    },
                    data = response.Result.PagedAllStates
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
        [Route("GetStatusById")]
        [ProducesResponseType(200, Type = typeof(List<AllStatesResponse>))]
        public ActionResult<ResultOperation<List<AllStatesResponse>>> GetStatusById([FromQuery] int IdStatus, [FromQuery] QueryFilter entity, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");
                var response = _statesService.GetStatusById(entity, IdStatus);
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
                        response.Result.PagedAllStates.TotalCount,
                        response.Result.PagedAllStates.PageSize,
                        CurrentPage = response.Result.PagedAllStates.CurrentPage == 0 ? 1 : entity.PageNumber,
                        response.Result.PagedAllStates.TotalPages,
                        response.Result.PagedAllStates.HasNextPage,
                        response.Result.PagedAllStates.HasPreviousPage
                    },
                    data = response.Result.PagedAllStates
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
        [Route("CreateStatus")]
        public ActionResult<ResultOperation<State>> CreateTask([FromBody] CreateStatusRequest CreateData, [FromHeader] string Authorization)
        {
            var tokenString = ValidateAuthorizationHeader(Authorization);
            var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
            ValidateRole(token, "Administrador");
            var response = _statesService.CreateStatus(CreateData);
            if (!response.stateOperation)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, response);
            }
            return Ok(response.Result);
        }
        #endregion

        #region PUT
        [HttpPut]
        [Route("UpdateStatus")]
        [ProducesResponseType(200, Type = typeof(bool))]
        public ActionResult<ResultOperation<bool>> UpdateStatus([FromBody] UpdateStatusRequest UpdateData, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");

                var response = _statesService.UpdateStatus(UpdateData);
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
        [Route("DeleteStatus")]
        [ProducesResponseType(200, Type = typeof(bool))]
        public ActionResult<ResultOperation<bool>> DeleteStatus([FromQuery] int IdStatus, [FromHeader] string Authorization)
        {
            try
            {
                var tokenString = ValidateAuthorizationHeader(Authorization);
                var token = ValidateToken(tokenString, _configuration["Authentication:SecretKey"]);
                ValidateRole(token, "Administrador");

                var response = _statesService.DeleteStatus(IdStatus);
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
