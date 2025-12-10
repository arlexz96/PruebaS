using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ApiGenerico.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class RestictStateDelete : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_TaskItems_States_StateId",
                table: "TaskItems");

            migrationBuilder.UpdateData(
                table: "States",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7509));

            migrationBuilder.UpdateData(
                table: "States",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7511));

            migrationBuilder.UpdateData(
                table: "States",
                keyColumn: "Id",
                keyValue: 3,
                column: "CreatedAt",
                value: new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7512));

            migrationBuilder.UpdateData(
                table: "TaskItems",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "DueDate", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7716), new DateTime(2025, 12, 16, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7705), new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7716) });

            migrationBuilder.UpdateData(
                table: "TaskItems",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "DueDate", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7719), new DateTime(2025, 12, 23, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7718), new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7719) });

            migrationBuilder.UpdateData(
                table: "TaskItems",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "DueDate", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7721), new DateTime(2025, 12, 30, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7720), new DateTime(2025, 12, 9, 16, 49, 34, 538, DateTimeKind.Utc).AddTicks(7721) });

            migrationBuilder.AddForeignKey(
                name: "FK_TaskItems_States_StateId",
                table: "TaskItems",
                column: "StateId",
                principalTable: "States",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_TaskItems_States_StateId",
                table: "TaskItems");

            migrationBuilder.UpdateData(
                table: "States",
                keyColumn: "Id",
                keyValue: 1,
                column: "CreatedAt",
                value: new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(267));

            migrationBuilder.UpdateData(
                table: "States",
                keyColumn: "Id",
                keyValue: 2,
                column: "CreatedAt",
                value: new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(269));

            migrationBuilder.UpdateData(
                table: "States",
                keyColumn: "Id",
                keyValue: 3,
                column: "CreatedAt",
                value: new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(270));

            migrationBuilder.UpdateData(
                table: "TaskItems",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "DueDate", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(379), new DateTime(2025, 12, 16, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(369), new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(379) });

            migrationBuilder.UpdateData(
                table: "TaskItems",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "CreatedAt", "DueDate", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(381), new DateTime(2025, 12, 23, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(381), new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(382) });

            migrationBuilder.UpdateData(
                table: "TaskItems",
                keyColumn: "Id",
                keyValue: 3,
                columns: new[] { "CreatedAt", "DueDate", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(383), new DateTime(2025, 12, 30, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(383), new DateTime(2025, 12, 9, 15, 57, 40, 681, DateTimeKind.Utc).AddTicks(384) });

            migrationBuilder.AddForeignKey(
                name: "FK_TaskItems_States_StateId",
                table: "TaskItems",
                column: "StateId",
                principalTable: "States",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
