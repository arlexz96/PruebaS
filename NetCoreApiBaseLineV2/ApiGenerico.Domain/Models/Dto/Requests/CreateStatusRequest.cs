using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Domain.Models.Dto.Requests
{
    public class CreateStatusRequest
    {
        [Required]
        public string Name { get; set; }
    }
}
