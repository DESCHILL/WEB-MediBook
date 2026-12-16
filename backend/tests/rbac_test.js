import { test } from 'node:test';
import assert from 'node:assert/strict';
import { has_permission } from '../src/config/role_permissions.js';
import { require_permissions, require_roles } from '../src/middleware/auth_middleware.js';

test('RBAC: ma trận quyền cách ly ba vai trò', () => {
    for (const [permission, owner] of [['admin:manage', 'ADMIN'], ['schedule:manage', 'ADMIN'], ['upload:create', 'ADMIN'], ['doctor:workspace', 'BAC_SI'], ['result:write', 'BAC_SI'], ['appointment:manage_own', 'BENH_NHAN'], ['profile:manage_own', 'BENH_NHAN'], ['result:read_own', 'BENH_NHAN']]) {
        for (const role of ['ADMIN', 'BAC_SI', 'BENH_NHAN', 'UNKNOWN', '__proto__']) {
            assert.equal(has_permission(role, permission), role === owner);
        }
    }
});

test('RBAC: chưa đăng nhập trả 401; sai quyền trả 403; đúng quyền mới gọi next', () => {
    const guard = require_permissions('schedule:manage');
    assert.throws(() => guard({}, {}, () => {}), { status: 401 });
    for (const role of ['BAC_SI', 'BENH_NHAN', 'UNKNOWN']) {
        assert.throws(() => guard({ auth: { account: { vai_tro: role } } }, {}, () => {}), { status: 403 });
    }
    let called = false;
    guard({ auth: { account: { vai_tro: 'ADMIN' } } }, {}, () => { called = true; });
    assert.equal(called, true);
});

test('RBAC: vai trò không khai báo và quyền rỗng không được phép truy cập', () => {
    assert.throws(() => require_roles('UNKNOWN')({ auth: { account: { vai_tro: 'UNKNOWN' } } }, {}, () => {}), { status: 403 });
    assert.throws(() => require_permissions()({ auth: { account: { vai_tro: 'ADMIN' } } }, {}, () => {}), { status: 403 });
});
