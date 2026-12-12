# Secret Santa 2027 — JSS ISH

Comic-inspired Secret Santa website for JSS Institute of Speech and Hearing, Dharwad.

## Groups
- 1st Year BASLP — 44
- 2nd Year BASLP — 44
- 3rd Year BASLP — 43
- Interns — 38
- MSc Audiology + Speech — 11

Total capacity: 180. Each group must have an independent code, participant pool, and draw.

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the Supabase project settings.

## Important status
The homepage is the initial UI scaffold. Registration, access-code verification, participant access tokens, admin authentication, draw finalization, and match viewing are **not implemented yet**. Do not collect real participant names or launch registration until the server-side Supabase functions and authorization policies are implemented and tested.
