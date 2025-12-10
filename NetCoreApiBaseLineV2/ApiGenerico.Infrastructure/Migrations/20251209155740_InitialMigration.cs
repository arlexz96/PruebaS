using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ApiGenerico.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class InitialMigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "States",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_States", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "TaskItems",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DueDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                    StateId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TaskItems", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TaskItems_States_StateId",
                        column: x => x.StateId,
                        principalTable: "States",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "States",
                columns: new[] { "Id", "CreatedAt", "Name", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(267), "Pendiente", null },
                    { 2, new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(269), "En Progreso", null },
                    { 3, new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(270), "Completado", null }
                });

            migrationBuilder.InsertData(
                table: "TaskItems",
                columns: new[] { "Id", "CreatedAt", "Description", "DueDate", "StateId", "Title", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(379), "Practicar programacion", new DateTime(2025, 12, 16, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(369), 1, "Programar", new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(379) },
                    { 2, new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(381), "Ir a nadar", new DateTime(2025, 12, 23, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(381), 2, "Nadar", new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(382) },
                    { 3, new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(383), "Ir al gym a las 6", new DateTime(2025, 12, 30, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(383), 3, "Gym", new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(384) }
                });

            migrationBuilder.CreateIndex(
                name: "IX_TaskItems_StateId",
                table: "TaskItems",
                column: "StateId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TaskItems");

            migrationBuilder.DropTable(
                name: "States");
        }
    }
}
