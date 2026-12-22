# AI Calling Agent — Interior Business (Next.js MVP)

Henry-r interior business-er jonno: lead ashle AI phone call, kotha, note, office visit booking.

## Run
```bash
npm install
npm run dev   # http://localhost:3100
npm run build
```

## Ekhon ja ache (MVP)
- Dashboard: total lead, AI calls, office visits, follow-up count
- Lead add (name, phone, source, project, location, size, budget)
- Lead list + detail, status
- **AI Call button (mock provider)**: simulated Banglish call, transcript, auto note, office visit book, status update
- Office Visits list
- AI script edit (browser-e save)
- Provider abstraction `lib/provider.js` — mock ready, live plug-in point ready
- API: `GET/POST /api/leads`, `POST /api/call`
- Data: `data/leads.json` (local MVP; production-e DB lagbe)

## Real call live korte lagbe
1. BD business/IP phone number (caller ID hisebe dekhabe)
2. Provider account: Retell/Vapi + SIP trunk, ba Bangladesh local IP telephony provider
3. `.env`-e `CALL_PROVIDER`, `CALL_API_KEY`, `CALL_FROM_NUMBER`, `AI_AGENT_ID`
4. Lead source connect: Facebook Lead Ads / website form webhook → `/api/leads`
5. SMS/WhatsApp confirmation + follow-up retry job
6. Production DB (Postgres) + login/auth

Note: mock mode-e kono real phone call jay na.
