import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
if (!process.env.APPLICATION_ROOT) throw new Error('Thiếu APPLICATION_ROOT');
const {parse_id,public_doctor}=await import(pathToFileURL(resolve(process.env.APPLICATION_ROOT,'backend/src/services/catalog_service.js')));
for(const id of ['1','9223372036854775807']) test(`UNIT-CAT hợp lệ ${id}`,()=>assert.equal(parse_id(id),id));
for(const id of ['0','-1','1.5','abc','9223372036854775808',1,null]) test(`UNIT-CAT từ chối ${JSON.stringify(id)}`,()=>assert.throws(()=>parse_id(id),{status:400}));
test('CAT08: dữ liệu công khai không lộ dữ liệu tài khoản',()=>{
    const result=public_doctor({bac_si_id:1,chuyen_khoa_id:2,ho_ten:'Bác sĩ giả lập',email:'fake@example.test',mat_khau_hash:'fake_hash',vai_tro:'ADMIN'});
    for(const field of ['email','mat_khau_hash','vai_tro']) assert.equal(Object.hasOwn(result,field),false);
    assert.equal(result.bac_si_id,'1');
});
