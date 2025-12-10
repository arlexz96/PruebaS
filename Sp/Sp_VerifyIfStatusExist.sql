CREATE OR ALTER PROCEDURE Sp_VerifyIfStatusExist
    @Name NVARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    IF EXISTS (SELECT 1 FROM States WHERE Name = @Name)
        SELECT 1 AS Result;
    ELSE
        SELECT 0 AS Result;
END;