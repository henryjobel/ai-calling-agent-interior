'use client';
import {useEffect,useState} from 'react';
const DEFAULT_SCRIPT=`Tumi interior business-er AI assistant. Bangla/Banglish-e polite vabe kotha bolo.
Prothome nijeke AI assistant bole porichoy dao. Lead-er project type, location, size (sqft), budget, timeline jano.
Shesh-e office visit-er jonno date/time fix koro. Price niye sure na hole bolo office-e estimate deya hobe.`;
export default function Page(){
 const [leads,setLeads]=useState([]);const [provider,setProvider]=useState(null);
 const [sel,setSel]=useState(null);const [calling,setCalling]=useState(false);const [msg,setMsg]=useState('');
 const [script,setScript]=useState(DEFAULT_SCRIPT);
 const [form,setForm]=useState({name:'',phone:'',source:'Facebook Lead',project:'Flat Interior',location:'Dhaka',size:'',budget:''});
 async function load(){const r=await fetch('/api/leads');const d=await r.json();setLeads(d.leads);setProvider(d.provider);setSel(s=>d.leads.find(l=>l.id===s?.id)||d.leads[0]);}
 useEffect(()=>{load();const s=localStorage.getItem('ai-script');if(s)setScript(s);},[]);
 async function addLead(e){e.preventDefault();const r=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});const d=await r.json();
  if(!r.ok){setMsg(d.error);return;} setForm({...form,name:'',phone:'',size:'',budget:''});setMsg('Lead add hoise. Ekhon AI Call button-e click koro.');await load();setSel(d.lead);}
 async function call(lead){setCalling(true);setMsg('AI call kortese… (mock mode)');localStorage.setItem('ai-script',script);
  const r=await fetch('/api/call',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({leadId:lead.id,script})});const d=await r.json();setCalling(false);
  if(!r.ok){setMsg(d.error);return;} setMsg('Call sesh. Note + office visit save hoise.');await load();setSel(d.lead);}
 const visits=leads.filter(l=>l.visit);const calls=leads.reduce((n,l)=>n+(l.calls?.length||0),0);
 return <div className="app">
  <aside className="side"><div className="logo">Call<span>AI</span> Interior</div><p className="muted">Lead ashle AI phone call korbe, note nibe, office visit fix korbe.</p>
   <nav className="nav"><a className="active" href="#dashboard">Dashboard</a><a href="#leads">Leads</a><a href="#visits">Office Visits</a><a href="#script">AI Script</a><a href="#provider">Provider Setup</a></nav>
   <div className="card" style={{marginTop:24}}><b>Mode: {provider?.mode||'…'}</b><p className="muted">Provider: {provider?.provider}<br/>From number: {provider?.fromNumber}</p></div></aside>
  <main className="main" id="dashboard">
   <div className="between"><div><h1>AI Calling Agent</h1><p className="muted">Interior lead → AI call → note → office visit. Ekhon mock provider-e test choltese, real number bosale live call jabe.</p></div>
   <span className="badge new">{provider?.mode||'Loading'}</span></div>
   {msg&&<div className="notice">{msg}</div>}
   <section className="grid">
    <div className="card"><div className="muted">Total Leads</div><div className="stat">{leads.length}</div></div>
    <div className="card"><div className="muted">AI Calls Done</div><div className="stat blue">{calls}</div></div>
    <div className="card"><div className="muted">Office Visits</div><div className="stat green">{visits.length}</div></div>
    <div className="card"><div className="muted">New / Follow-up</div><div className="stat gold">{leads.filter(l=>['New','Follow-up'].includes(l.status)).length}</div></div>
   </section>
   <div className="cols">
    <div style={{display:'grid',gap:16}}>
     <section className="card" id="leads"><h2>Leads</h2><div style={{overflowX:'auto'}}><table><thead><tr><th>Lead</th><th>Project</th><th>Status</th><th>Action</th></tr></thead><tbody>
      {leads.map(l=><tr key={l.id} onClick={()=>setSel(l)} style={{cursor:'pointer',background:sel?.id===l.id?'#16233a':'transparent'}}>
       <td><b>{l.name}</b><br/><span className="muted">{l.phone}<br/>{l.source}</span></td>
       <td>{l.project}<br/><span className="muted">{l.location} • {l.size}<br/>{l.budget}</span></td>
       <td><span className={'badge '+(l.visit?'visit':l.status==='New'?'new':'')}>{l.status}</span>{l.visit&&<div className="muted">{l.visit.date} {l.visit.time}</div>}</td>
       <td><button disabled={calling} onClick={e=>{e.stopPropagation();setSel(l);call(l);}}>{calling?'Calling…':'📞 AI Call'}</button></td></tr>)}
     </tbody></table></div></section>
     <section className="card" id="visits"><h2>Office Visits</h2>{visits.length?visits.map(l=><div className="visit" key={l.id}><b>{l.name}</b> — {l.visit.date}, {l.visit.time}, {l.visit.place}<br/><span className="muted">{l.project} • {l.location} • {l.budget}</span></div>):<p className="muted">Ekhono visit book hoy nai.</p>}</section>
     <section className="card" id="script"><h2>AI Call Script / Instructions</h2><textarea rows={7} value={script} onChange={e=>setScript(e.target.value)}/><p className="muted">Script change kore AI Call dile save hoye jabe.</p></section>
    </div>
    <div style={{display:'grid',gap:16}}>
     <section className="card"><h2>New Lead Add</h2><form onSubmit={addLead}>
      <label>Name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Client name"/>
      <label>Phone</label><input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+8801XXXXXXXXX"/>
      <label>Source</label><select value={form.source} onChange={e=>setForm({...form,source:e.target.value})}><option>Facebook Lead</option><option>Website</option><option>Google / Website</option><option>WhatsApp</option><option>Manual</option></select>
      <label>Project</label><select value={form.project} onChange={e=>setForm({...form,project:e.target.value})}><option>Flat Interior</option><option>Kitchen + Living</option><option>Office Interior</option><option>Full Home Interior</option></select>
      <label>Location</label><input value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/>
      <label>Size</label><input value={form.size} onChange={e=>setForm({...form,size:e.target.value})} placeholder="1450 sqft"/>
      <label>Budget</label><input value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})} placeholder="৳15–20 lakh"/>
      <button type="submit">Lead Add Koro</button></form></section>
     {sel&&<section className="card"><h2>{sel.name}</h2><p className="muted">{sel.phone} • {sel.source}<br/>{sel.project} • {sel.location} • {sel.size} • {sel.budget}</p>
      <p><b>Note:</b> {sel.notes||'Ekhono note nai. AI call dile auto note ashbe.'}</p>
      {sel.visit&&<div className="visit"><b>Office Visit:</b> {sel.visit.date}, {sel.visit.time}</div>}
      <button disabled={calling} onClick={()=>call(sel)}>{calling?'AI Calling…':'📞 AI Call Koro'}</button>
      {sel.calls?.[0]&&<><h2>Last Call — {sel.calls[0].duration}</h2><p className="muted">{sel.calls[0].summary}</p>
       <div className="transcript">{sel.calls[0].transcript.map((t,i)=><div className="bubble" key={i}><b>{t[0]}:</b> {t[1]}</div>)}</div></>}
     </section>}
     <section className="card" id="provider"><h2>Real Call Live Korte Lagbe</h2><p className="muted">
      1) BD business/IP phone number (caller ID)<br/>2) Call provider account (Retell/Vapi + SIP, ba local provider)<br/>
      3) API key + from number (.env)<br/>4) Lead source connect (Facebook/Website form)<br/>5) SMS/WhatsApp confirmation</p>
      <p className="muted">Env: CALL_PROVIDER, CALL_API_KEY, CALL_FROM_NUMBER — .env.example dekho.</p></section>
    </div>
   </div>
  </main></div>;
}
