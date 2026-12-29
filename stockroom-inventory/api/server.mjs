import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const seed = JSON.parse(await readFile(new URL('../public/api/products.json', import.meta.url),'utf8'));
const categories = ['Electronics','Office','Home','Accessories'];
const invalid = (data) => !data || typeof data.name !== 'string' || !data.name.trim() || data.name.length>100 || typeof data.sku !== 'string' || !data.sku.trim() || data.sku.length>30 || !categories.includes(data.category) || !Number.isInteger(data.stock) || data.stock<0 || !Number.isFinite(data.price) || data.price<0 || !Number.isInteger(data.reorderPoint) || data.reorderPoint<0;
function json(res,code,data){res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
async function body(req){let s='';for await(const chunk of req){s+=chunk;if(s.length>10000)throw Error('Request too large');}return JSON.parse(s)}
export function makeServer(){
 let products=structuredClone(seed);
 return createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost'), path=url.pathname, method=req.method;
   if(path==='/api/products'&&method==='GET')return json(res,200,products);
   if(path==='/api/products/reset'&&method==='POST'){products=structuredClone(seed);return json(res,200,products)}
   if(path==='/api/products'&&method==='POST'){
    const data=await body(req);if(invalid(data))return json(res,400,{error:'Invalid product details.'});
    const sku=data.sku.trim().toUpperCase();if(products.some(p=>p.sku===sku))return json(res,409,{error:'This SKU already exists.'});
    const p={id:randomUUID(),sku,name:data.name.trim(),category:data.category,stock:data.stock,price:data.price,reorderPoint:data.reorderPoint,updatedAt:new Date().toISOString()};products.unshift(p);return json(res,201,p);
   }
   const match=path.match(/^\/api\/products\/([^/]+)$/);
   if(match){
    const id=decodeURIComponent(match[1]), index=products.findIndex(p=>p.id===id);
    if(index===-1)return json(res,404,{error:'Product not found.'});
    if(method==='GET')return json(res,200,products[index]);
    if(method==='PUT'){
     const data=await body(req);if(invalid(data))return json(res,400,{error:'Invalid product details.'});
     const sku=data.sku.trim().toUpperCase();if(products.some(p=>p.id!==id&&p.sku===sku))return json(res,409,{error:'This SKU already exists.'});
     products[index]={id,sku,name:data.name.trim(),category:data.category,stock:data.stock,price:data.price,reorderPoint:data.reorderPoint,updatedAt:new Date().toISOString()};return json(res,200,products[index]);
    }
    if(method==='DELETE'){products.splice(index,1);return json(res,200,{deleted:true})}
   }
   return json(res,404,{error:'Route not found.'});
  }catch(e){return json(res,400,{error:e instanceof SyntaxError?'Invalid JSON.':'Invalid request.'})}
 });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const port=Number(process.env.PORT||3001);makeServer().listen(port,'127.0.0.1',()=>console.log('Stockroom REST API: http://127.0.0.1:'+port+'/api/products'));
}
