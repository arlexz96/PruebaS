CREATE OR ALTER PROCEDURE Sp_DeleteState
    @StateId INT
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        IF EXISTS (SELECT 1 FROM TaskItems WHERE StateId = @StateId)
        BEGIN
            SELECT 0 AS Result;
        END
        ELSE
        BEGIN
            DELETE FROM States WHERE Id = @StateId;
            SELECT 1 AS Result;
        END
    END TRY
    BEGIN CATCH
        SELECT 0 AS Result;
    END CATCH
END;