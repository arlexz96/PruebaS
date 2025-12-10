using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace ApiGenerico.Domain.Models.Dto.Requests
{
    public class CreateTaskRequest
    {
        [Required(ErrorMessage = "El título es obligatorio.")]
        public string Title { get; set; }

        public string? Description { get; set; }

        public DateTime? DueDate { get; set; }
        public int StateId { get; set; }
    }
}
