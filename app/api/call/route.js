import {getLeads,updateLead} from '@/lib/store'; import {placeCall} from '@/lib/provider';
export const dynamic='force-dynamic';
export async function POST(req){ const {leadId,script}=await req.json(); const lead=getLeads().find(l=>l.id===leadId);
 if(!lead) return Response.json({error:'Lead pawa jay nai'},{status:404});
 try{ const call=await placeCall(lead,script);
  const updated=updateLead(leadId,{status:'Visit Booked',notes:call.notes,visit:call.visit,calls:[call,...(lead.calls||[])]});
  return Response.json({lead:updated,call});
 }catch(e){ return Response.json({error:e.message},{status:400}); } }
