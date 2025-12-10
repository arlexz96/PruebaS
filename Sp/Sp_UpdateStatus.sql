CREATE OR ALTER PROCEDURE Sp_UpdateStatus
    @Id INT,
    @Name NVARCHAR(200),
    @CreatedAt DATETIME2,
    @UpdatedAt DATETIME2

AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        UPDATE States
        SET
            Name = @Name,
            CreatedAt = @CreatedAt,
            UpdatedAt = @UpdatedAt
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