const fs=require('fs');
const buf=fs.readFileSync(process.argv[2]);
const dec=new TextDecoder('utf-8',{fatal:true});
const out=[];
let start=0;
for(let i=0;i<=buf.length;i++){
  if(i===buf.length||buf[i]===10){
    if(i===buf.length&&start===i)break;
    const line=buf.subarray(start,i);
    start=i+1;
    let v;
    try{v=JSON.parse(dec.decode(line));}catch{continue;}
    const isObject=v!==null&&typeof v==='object'&&!Array.isArray(v);
    if(isObject){out.push(line,Buffer.from('\n'));}
  }
}
process.stdout.write(Buffer.concat(out));
