const crypto = require('node:crypto');
module.exports = async (req, res) => {
  const end = (status, code, extra={}) => res.status(status).json({ok:status===200,code,...extra});
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return end(405,'method');
  if (!/^application\/json\b/i.test(req.headers['content-type']||'') || req.headers.origin !== 'https://'+req.headers.host) return end(403,'origin');
  const b=req.body||{};
  const field=k=>typeof b[k]==='string'?b[k].trim():'';
  const [kind,name,email,company,topic,message]=['kind','name','email','company','topic','message'].map(field);
  if(b.website||!['合作洽詢','一般聯絡'].includes(kind)||!name||!topic||!message||message.length>3000||name.length>80||company.length>120||topic.length>80||email.length>254||!/^[-a-z0-9._+]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||/[\r\n\0]/.test(name+topic+company)||(kind==='合作洽詢'&&!company))return end(400,'invalid');
  const url=(process.env.FOCITO_SCRIPT_URL||'').trim(), secret=(process.env.FOCITO_FORM_SECRET||'').trim();
  if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)||secret.length<32)return end(503,'not_configured');
  const ip=String(req.headers['x-real-ip']||req.headers['x-forwarded-for']||'unknown').split(',')[0].trim();
  const visitor=crypto.createHmac('sha256',secret).update(ip).digest('hex');
  const id=crypto.randomUUID();
  try {
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret,visitor,id,kind,name,email,company,topic,message}),signal:AbortSignal.timeout(20000),redirect:'follow'});
    if(!response.ok)return end(502,'unknown');
    const result=await response.json();
    if(result.ok===true && result.id===id) return end(200,'received',{id,mailSent:result.mailSent===true});
    if(result.code==='limit')return end(429,'limit');
    if(result.code==='invalid')return end(400,'invalid');
    return end(502,'unknown');
  } catch {return end(502,'unknown');}
};
