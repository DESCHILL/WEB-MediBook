import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {spawn} from 'node:child_process';
if(!process.env.APPLICATION_ROOT) throw new Error('Thiếu APPLICATION_ROOT');
const {create_app}=await import(pathToFileURL(resolve(process.env.APPLICATION_ROOT,'backend/src/app.js')));
// Chỉ nhóm validation/unauthenticated: không cấu hình SQL, không giả lập response.
const database={query:async()=>{throw new Error('Nhóm test này không được truy cập SQL');}};
const app=create_app(database,{auth_config:{jwt_secret:'acceptance_fixture_only_32_bytes_secret',app_origin:'http://127.0.0.1:5173'}});
const server=app.listen(0,'127.0.0.1',()=>{
    const child=spawn(process.execPath,['verification/run_verification.js','acceptance',...process.argv.slice(2)],{stdio:'inherit',env:{...process.env,ACCEPTANCE_BASE_URL:`http://127.0.0.1:${server.address().port}`}});
    child.on('exit',code=>server.close(()=>{process.exitCode=code??1;}));
});
