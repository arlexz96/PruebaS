CREATE OR ALTER PROCEDURE Sp_CreateTaskItem

    @Title NVARCHAR(200),
    @Description NVARCHAR(MAX) = NULL,
    @DueDate DATETIME2 = NULL,
    @CreatedAt DATETIME2,
    @UpdatedAt DATETIME2 = NULL,
	@StateId int
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        INSERT INTO TaskItems ( Title, Description, DueDate, CreatedAt, UpdatedAt, StateId)
        VALUES ( @Title, @Description, @DueDate, @CreatedAt, @UpdatedAt, @StateId);

        SELECT 1 AS Result;
    END TRY
    BEGIN CATCH
        SELECT 0 AS Result;
    END CATCH
END;

EXEC Sp_CreateTaskItem
    @Title = 'Mi nueva tarea 2',
    @Description = 'Descripción de la tarea',
    @DueDate = '2025-12-10 12:00:00',
    @CreatedAt = '2021-01-01',
    @UpdatedAt = null,
	@IsActive = 1,
	@StateId = 1;

