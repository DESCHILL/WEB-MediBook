SET XACT_ABORT ON;
BEGIN TRANSACTION;
GO

IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'CK_LichHen_TrangThai' AND parent_object_id = OBJECT_ID(N'dbo.LichHen'))
    ALTER TABLE dbo.LichHen DROP CONSTRAINT CK_LichHen_TrangThai;
GO

ALTER TABLE dbo.LichHen ADD CONSTRAINT CK_LichHen_TrangThai
    CHECK (trang_thai IN (N'Đã đặt',N'Đã check in',N'Đã hủy',N'Đã khám'));
GO

COMMIT TRANSACTION;
GO
