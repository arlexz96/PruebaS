CREATE OR ALTER PROCEDURE Sp_GetStatusById
@Id int
AS
BEGIN
    SET NOCOUNT ON;
        SELECT * FROM States where Id = @Id
END;
