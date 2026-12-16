import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const root = process.env.APPLICATION_ROOT;
if (!root) throw new Error('APPLICATION_ROOT phải chỉ tới bản code cần kiểm thử');
const {has_permission} = await import(pathToFileURL(resolve(root,'backend/src/config/role_permissions.js')));
// Expected xuất phát từ vai trò nghiệp vụ AUTH07, không đọc role_permissions để tự tạo expected.
for (const [id, role, permission, expected] of [
    ['UNIT-R01','ADMIN','schedule:manage',true],
    ['UNIT-R02','BAC_SI','schedule:manage',false],
    ['UNIT-R03','BENH_NHAN','schedule:manage',false],
    ['UNIT-R04','ADMIN','result:write',false],
    ['UNIT-R05','BAC_SI','result:write',true],
    ['UNIT-R06','BENH_NHAN','profile:manage_own',true],
    ['UNIT-R07','UNKNOWN','admin:manage',false],
    ['UNIT-R08','__proto__','admin:manage',false],
    ['UNIT-R09','ADMIN','unknown:permission',false],
]) test(`${id}: ${role} / ${permission} => ${expected}`,()=>assert.equal(has_permission(role,permission),expected));
