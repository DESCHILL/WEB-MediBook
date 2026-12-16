import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
// Fixture sai chủ động, không sửa code production hoặc expected của test.
const fixture=await mkdtemp(join(tmpdir(),'medibook_mutant_'));
try{
    await mkdir(join(fixture,'backend/src/config'),{recursive:true});
    await writeFile(join(fixture,'package.json'),'{"type":"module"}');
    await writeFile(join(fixture,'backend/src/config/role_permissions.js'),'export function has_permission(){ return true; }');
    const result=spawnSync(process.execPath,['verification/run_verification.js','unit','permissions'],{env:{...process.env,APPLICATION_ROOT:fixture},encoding:'utf8'});
    process.stdout.write(result.stdout??'');
    if(result.status===0||result.status===null) throw new Error('Không chứng minh được test bắt lỗi');
    if(!result.stdout.includes('fail 6')) throw new Error('Không đúng 6 assertion fail dự kiến; cần đọc lỗi');
    console.log('SENSITIVITY PASS: fixture cấp mọi quyền bị bắt bởi 6 test. Đây là thử lỗi mẫu, không phải mutation coverage toàn hệ thống.');
} finally { await rm(fixture,{recursive:true,force:true}); }
