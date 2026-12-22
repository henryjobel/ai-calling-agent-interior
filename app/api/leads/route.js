import {getLeads,addLead} from '@/lib/store'; import {providerStatus} from '@/lib/provider';
export const dynamic='force-dynamic';
export async function GET(){ return Response.json({leads:getLeads(),provider:providerStatus()}); }
export async function POST(req){ const b=await req.json(); if(!b.name||!b.phone) return Response.json({error:'Name + phone lagbe'},{status:400}); return Response.json({lead:addLead(b)},{status:201}); }
