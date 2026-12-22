// Provider abstraction: ekhon MOCK mode. Real call-er jonno env bosalei
// Retell / Vapi / Twilio / Plivo / local SIP trunk plug kora jabe.
export function providerStatus(){
  const p=process.env.CALL_PROVIDER||'mock';
  return {provider:p, mode:p==='mock'?'Mock (test)':'Live', fromNumber:process.env.CALL_FROM_NUMBER||'Not set', ready:p!=='mock' && !!process.env.CALL_API_KEY};
}
export async function placeCall(lead, script){
  const st=providerStatus();
  if(st.provider!=='mock'){
    // TODO real provider: POST to Retell/Vapi create-call with fromNumber, to=lead.phone, agent prompt=script
    throw new Error('Live provider key/number ekhono set kora hoy nai. Mock mode-e test koro.');
  }
  await new Promise(r=>setTimeout(r,600));
  const transcript=[
    ['AI',`Assalamu alaikum ${lead.name}, ami interior team theke AI assistant bolchi. Apni ${lead.project||'interior'} niye jante cheyechilen, ekhon 2 minute kotha bola jabe?`],
    ['Lead','Ji bolen.'],
    ['AI',`Apnar project location ${lead.location||'Dhaka'} ar size ${lead.size||'—'}, thik ache? Budget range ${lead.budget||'kemon rekhechen'}?`],
    ['Lead','Ji thik ache, budget niye office-e details jante chai.'],
    ['AI','Office-e ashle design, material ar estimate shoho bujhiye deya jabe. Kal bikal 4tay office visit korte parben?'],
    ['Lead','Ji, kal 4tay ashte parbo.'],
    ['AI','Dhonnobad. Ami visit ta note kore rakhlam, SMS/WhatsApp-e confirmation pathiye dibo.'],
  ];
  return {at:new Date().toISOString(),duration:'2m 48s',result:'Office visit booked',
    summary:`${lead.project} • ${lead.location} • ${lead.size} • Budget ${lead.budget}. Lead office visit-e raji.`,
    notes:`AI call done. ${lead.project}, ${lead.size}, budget ${lead.budget}. Office visit booked — design + estimate dekhate hobe.`,
    visit:{date:'Tomorrow',time:'4:00 PM',place:'Office'},transcript};
}
