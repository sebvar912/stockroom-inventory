import { test } from 'node:test';import assert from 'node:assert/strict';import { makeServer } from '../api/server.mjs';
test('REST API supports listing, creation, validation, updates, deletion and reset',async t=>{
 const server=makeServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));t.after(()=>server.close());
 const base='http://127.0.0.1:'+server.address().port+'/api/products';
 const req=(path='',method='GET',body)=>fetch(base+path,{method,headers:{'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
 let r=await req();assert.equal(r.status,200);assert.equal((await r.json()).length,12);
 const input={name:'Test keyboard',sku:'TEST-100',category:'Electronics',stock:6,price:30,reorderPoint:2};
 r=await req('','POST',input);assert.equal(r.status,201);const p=await r.json();assert.equal(p.sku,input.sku);
 assert.equal((await req('','POST',input)).status,409);
 assert.equal((await req('','POST',{...input,sku:'TEST-101',stock:-1})).status,400);
 r=await req('/'+p.id,'PUT',{...input,stock:1});assert.equal(r.status,200);assert.equal((await r.json()).stock,1);
 assert.equal((await req('/'+p.id,'DELETE')).status,200);assert.equal((await req('/'+p.id)).status,404);
 r=await req('/reset','POST');assert.equal((await r.json()).length,12);
});
