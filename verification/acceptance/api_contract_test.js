import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const contract=JSON.parse(await readFile(new URL('../specification/acceptance_cases.json',import.meta.url),'utf8'));
if(!process.env.ACCEPTANCE_BASE_URL) throw new Error('Thiếu ACCEPTANCE_BASE_URL; không tự bỏ qua test');
for(const item of contract.api_cases.filter(item=>!process.env.CASE_GROUP||item.group===process.env.CASE_GROUP)){
    test(`${item.id} ${item.path} => ${item.status}`,async()=>{
        const response=await fetch(`${process.env.ACCEPTANCE_BASE_URL}${item.path}`,{signal:AbortSignal.timeout(10000)});
        assert.equal(response.status,item.status);
    });
}
