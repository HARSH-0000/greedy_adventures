# Greedy Adventures AI Booking Assistant

A Next.js assistant for first-time skydivers. It runs on a Greedy Adventures homepage replica and helps visitors compare tandem packages, understand published experience details, view official photos, and submit a booking request for crew confirmation.

## What is implemented

- Editorial homepage based on live Greedy Adventures content and destinations.
- Floating chat widget with package cards for Pattaya and Mount Abu.
- Gemini-powered streamed chat using the open-source Vercel AI SDK.
- Curated knowledge retrieval from official Greedy Adventures pages. The model receives relevant facts and source URLs and is instructed not to answer unsupported questions.
- Official skydiving photos and a link to the experience page's media gallery.
- Two-step booking flow: enter details, review, then explicitly confirm the request.
- Supabase persistence for booking requests with status "pending". A request is not a confirmed slot.
- ai-log folder with the build approach, prompts captured from this session, and AI coding guardrails.

## Stack choices

| Layer | Choice | Why |
| --- | --- | --- |
| Web app | Next.js App Router + TypeScript | One deployable project for the homepage, UI and server routes. |
| Chat SDK | Vercel AI SDK (ai, @ai-sdk/react) | Open-source, provider-agnostic streaming and chat state; works directly with Next.js. |
| Model | Google Gemini 3.8 Flash via @ai-sdk/google | Fast conversational model; provider key stays server-side. |
| Knowledge | Curated TypeScript source records + keyword retrieval | Small, auditable source set for this assignment; no vector DB needed for this volume. |
| Booking database | Supabase Postgres | Stores booking requests only after the customer confirms. |
| Hosting | Vercel | Native Next.js deployment and environment variables. |

The chat SDK choice is based on the Vercel AI SDK's public chatbot APIs and Vercel-maintained open-source examples:
- https://github.com/vercel/ai
- https://github.com/vercel/chatbot
- https://ai-sdk.dev/docs/ai-sdk-ui/chatbot
- https://ai-sdk.dev/docs/ai-sdk-ui/use-chat

## Run locally

Requirements: Node.js 22+ and npm.

1. Install dependencies.

   ~~~bash
   npm install
   ~~~

2. Copy .env.example to .env.local and set:

   ~~~env
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_studio_key
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your_server_only_service_role_key
   ~~~

3. In Supabase, open the SQL editor and run supabase/schema.sql.

4. Start the development server.

   ~~~bash
   npm run dev
   ~~~

5. Open http://localhost:3000.

The chat requires GOOGLE_GENERATIVE_AI_API_KEY. The booking flow requires the Supabase URL and service-role key. The service-role key is read only by the server route and must never be exposed as a NEXT_PUBLIC_* variable.

## Deploy to Vercel

Import this repository into Vercel, select the Next.js framework preset, add the three environment variables above, and deploy. Run the SQL migration in Supabase before testing the booking form.

## Booking behaviour

The customer selects a package and date, enters contact details, reviews the request, and presses Confirm booking request. Only then does the browser call POST /api/bookings. The API validates the date and package, then inserts a pending row into Supabase. It never claims a slot is available or confirmed.

If Supabase is not configured, the API returns an explicit error and does not pretend that a booking was saved. Actual operator availability checks, customer notifications, payments and booking confirmation are not integrated.

## Knowledge and safety boundaries

The curated knowledge covers the Pattaya and Mount Abu tandem experiences, their published packages and prices, general booking terms, weather notes, participant requirements, and contact details. The source pages differ on some participant limits; the assistant is instructed to surface the difference and refer customers to the crew rather than invent a universal rule.

The current retrieval is lexical keyword matching, not embeddings or a vector database. For a small, manually maintained knowledge set, this keeps the source-to-answer path easy to inspect. It can later be replaced with hybrid retrieval without changing the chat interface.

## What's still missing

- Direct in-chat playback of an official video asset. The public pages expose photos and link to the experience gallery, but a stable direct video URL was not available from the source pages inspected for this build.
- Live date/slot availability integration with the dropzone or booking system. A submitted request is only pending until the crew confirms it.
- Automated WhatsApp/email notifications and an internal booking-review dashboard.
- Authenticated customer booking history and rate limiting for production traffic.
- Automated tests and a final browser QA pass after environment variables are configured.

## Source pages used

- https://greedyadventures.com/
- https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya
- https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving
- https://greedyadventures.com/terms
- https://greedyadventures.com/contact
