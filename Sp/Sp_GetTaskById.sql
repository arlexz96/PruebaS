CREATE OR ALTER PROCEDURE Sp_GetTaskById
    @TaskId INT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT 
        t.Id,
        t.Title,
        t.Description,
        t.DueDate,
        t.CreatedAt,
        t.UpdatedAt,
        s.Id AS StateId,
        s.Name AS StateName,
        s.CreatedAt,
        s.UpdatedAt
    FROM TaskItems t
    INNER JOIN States s
        ON t.StateId = s.Id
    WHERE t.Id = @TaskId;
END;