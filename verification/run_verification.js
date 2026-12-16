import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
const [mode='unit',group]=process.argv.slice(2);
const groups={permissions:['verification/unit/permissions_test.js'],catalog:['verification/unit/catalog_test.js']};
const files=mode==='unit'?(group?groups[group]:Object.values(groups).flat()):mode==='acceptance'?['verification/acceptance/api_contract_test.js']:undefined;
if(!files) throw new Error('Dùng unit [permissions|catalog] hoặc acceptance [access|catalog]');
if(mode==='unit'&&!process.env.APPLICATION_ROOT) throw new Error('Đặt APPLICATION_ROOT tới checkout nhánh code');
const result=spawnSync(process.execPath,['--test',...files.map(file=>resolve(file))],{stdio:'inherit',env:{...process.env,...(mode==='acceptance'&&group?{CASE_GROUP:group}:{})}});
process.exit(result.status??1);
