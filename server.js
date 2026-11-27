import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import crypto from "node:crypto";
const app=express(), port=process.env.PORT||10000;
const key=process.env.OPENAI_API_KEY, code=process.env.JARVIS_ACCESS_CODE, model=process.env.OPENAI_MODEL||"gpt-5.5";
if(!key||!code){console.error("Set OPENAI_API_KEY and JARVIS_ACCESS_CODE in server environment.");process.exit(1)}
const ai=new OpenAI({apiKey:key});
app.use(helmet({contentSecurityPolicy:false}));app.use(express.json({limit:"20kb"}));
app.use("/api/",rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:"draft-8",legacyHeaders:false}));
function equal(a,b){let x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&crypto.timingSafeEqual(x,y)}
app.get("/api/health",(_q,r)=>r.json({ok:true,service:"JARVIS"}));
app.post("/api/chat",async(req,res)=>{
 const supplied=(req.headers.authorization||"").replace(/^Bearer\s+/i,"");
 if(!equal(supplied,code))return res.status(401).json({error:"Access code incorrect."});
 const msgs=req.body?.messages;
 if(!Array.isArray(msgs)||msgs.length<1||msgs.length>12)return res.status(400).json({error:"Send 1 to 12 messages."});
 const input=[];
 for(const m of msgs){if(!m||!["user","assistant"].includes(m.role)||typeof m.content!=="string"||m.content.length>4000)return res.status(400).json({error:"Invalid message."});input.push({role:m.role,content:m.content})}
 try{const out=await ai.responses.create({model,instructions:"You are JARVIS, a helpful personal AI assistant. Be concise, natural, polite, and respond in the language the user uses, including Hindi and English. Be honest about limitations. Do not claim to control the phone.",input,max_output_tokens:700});res.json({reply:out.output_text||"I could not create a text response. Please try again."})}
 catch(e){console.error("OpenAI error",e?.status||e?.message||"unknown");res.status(502).json({error:"AI request failed. Check API billing, model access, and server logs."})}
});
app.use((req,res,next)=>{if(["/server.js","/package.json","/.gitignore"].includes(req.path))return res.sendStatus(404);next()});
app.use(express.static(".",{index:"index.html"}));
app.use((_q,r)=>r.sendFile(process.cwd()+"/index.html"));
app.listen(port,"0.0.0.0",()=>console.log("JARVIS server listening on "+port));
