using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SmartSociety.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddRoleToUserAndAdmin : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Role",
                table: "Users",
                type: "longtext",
                nullable: false)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<string>(
                name: "Role",
                table: "Admins",
                type: "longtext",
                nullable: false)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.UpdateData(
                table: "Admins",
                keyColumn: "Id",
                keyValue: 1L,
                column: "Role",
                value: "admin");

            migrationBuilder.UpdateData(
                table: "Complaints",
                keyColumn: "Id",
                keyValue: 1L,
                column: "Date",
                value: new DateTime(2025, 6, 28, 21, 32, 37, 605, DateTimeKind.Local).AddTicks(5206));

            migrationBuilder.UpdateData(
                table: "Complaints",
                keyColumn: "Id",
                keyValue: 2L,
                column: "Date",
                value: new DateTime(2025, 7, 1, 21, 32, 37, 605, DateTimeKind.Local).AddTicks(5212));

            migrationBuilder.UpdateData(
                table: "MaintenancePayments",
                keyColumn: "Id",
                keyValue: 1L,
                column: "PaymentDate",
                value: new DateTime(2025, 6, 3, 21, 32, 37, 605, DateTimeKind.Local).AddTicks(5153));

            migrationBuilder.UpdateData(
                table: "MaintenancePayments",
                keyColumn: "Id",
                keyValue: 2L,
                column: "PaymentDate",
                value: new DateTime(2025, 7, 3, 21, 32, 37, 605, DateTimeKind.Local).AddTicks(5169));

            migrationBuilder.UpdateData(
                table: "Notices",
                keyColumn: "Id",
                keyValue: 1L,
                column: "Date",
                value: new DateTime(2025, 7, 3, 21, 32, 37, 605, DateTimeKind.Local).AddTicks(5251));

            migrationBuilder.UpdateData(
                table: "Notices",
                keyColumn: "Id",
                keyValue: 2L,
                column: "Date",
                value: new DateTime(2025, 7, 3, 21, 32, 37, 605, DateTimeKind.Local).AddTicks(5254));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1L,
                column: "Role",
                value: "user");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 2L,
                column: "Role",
                value: "user");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Role",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "Role",
                table: "Admins");

            migrationBuilder.UpdateData(
                table: "Complaints",
                keyColumn: "Id",
                keyValue: 1L,
                column: "Date",
                value: new DateTime(2025, 6, 24, 16, 15, 29, 531, DateTimeKind.Local).AddTicks(1216));

            migrationBuilder.UpdateData(
                table: "Complaints",
                keyColumn: "Id",
                keyValue: 2L,
                column: "Date",
                value: new DateTime(2025, 6, 27, 16, 15, 29, 531, DateTimeKind.Local).AddTicks(1222));

            migrationBuilder.UpdateData(
                table: "MaintenancePayments",
                keyColumn: "Id",
                keyValue: 1L,
                column: "PaymentDate",
                value: new DateTime(2025, 5, 29, 16, 15, 29, 531, DateTimeKind.Local).AddTicks(1164));

            migrationBuilder.UpdateData(
                table: "MaintenancePayments",
                keyColumn: "Id",
                keyValue: 2L,
                column: "PaymentDate",
                value: new DateTime(2025, 6, 29, 16, 15, 29, 531, DateTimeKind.Local).AddTicks(1181));

            migrationBuilder.UpdateData(
                table: "Notices",
                keyColumn: "Id",
                keyValue: 1L,
                column: "Date",
                value: new DateTime(2025, 6, 29, 16, 15, 29, 531, DateTimeKind.Local).AddTicks(1278));

            migrationBuilder.UpdateData(
                table: "Notices",
                keyColumn: "Id",
                keyValue: 2L,
                column: "Date",
                value: new DateTime(2025, 6, 29, 16, 15, 29, 531, DateTimeKind.Local).AddTicks(1281));
        }
    }
}
