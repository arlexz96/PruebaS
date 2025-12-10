using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ApiGenerico.Domain.Models
{
    public class TaskItem
    {
        [Key]
        [Column("Id")]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }
        [Required]
        [Column("Title")]
        public string Title { get; set; }
        [Column("Description")]
        public string? Description { get; set; }
        [Column("DueDate")]
        public DateTime? DueDate { get; set; }
        [Column("CreatedAt")]
        public DateTime CreatedAt { get; set; }
        [Column("UpdatedAt")]
        public DateTime? UpdatedAt { get; set; }
        [Column("StateId")]
        public int StateId { get; set; }
        [ForeignKey("StateId")]
        public State State { get; set; }

    }
}
