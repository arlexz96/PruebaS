CREATE OR ALTER PROCEDURE Sp_CreateState
    @Name NVARCHAR(100),
    @CreatedAt DATETIME2,
    @UpdatedAt DATETIME2 = NULL
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        INSERT INTO States (Name, CreatedAt, UpdatedAt)
        VALUES (@Name, @CreatedAt, @UpdatedAt);

        SELECT 1 AS Result;
    END TRY
    BEGIN CATCH

        SELECT 0 AS Result;
    END CATCH
END;