CREATE OR ALTER PROCEDURE Sp_UpdateTaskItem
    @Id INT,
    @Title NVARCHAR(200),
    @Description NVARCHAR(MAX) = NULL,
    @DueDate DATETIME2 = NULL,
    @CreatedAt DATETIME2,
    @UpdatedAt DATETIME2 = NULL,
    @StateId INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        UPDATE TaskItems
        SET
            Title = @Title,
            Description = @Description,
            DueDate = @DueDate,
            CreatedAt = @CreatedAt,
            UpdatedAt = @UpdatedAt,
            StateId = @StateId
        WHERE Id = @Id;

        IF @@ROWCOUNT > 0
            SELECT 1 AS Result;
        ELSE
            SELECT 0 AS Result;
    END TRY
    BEGIN CATCH
        SELECT 0 AS Result;
    END CATCH
END;