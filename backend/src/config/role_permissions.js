// Quyền nghiệp vụ tập trung; vai trò không xác định luôn bị từ chối.
export const role_permissions = Object.freeze({
    ADMIN: Object.freeze(['admin:manage', 'schedule:manage', 'upload:create']),
    BAC_SI: Object.freeze(['doctor:workspace', 'result:write']),
    BENH_NHAN: Object.freeze(['appointment:manage_own', 'profile:manage_own', 'result:read_own']),
});

export function has_permission(role, permission) {
    return Object.hasOwn(role_permissions, role) && role_permissions[role].includes(permission);
}
