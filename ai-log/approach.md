# Build approach

## How the work started

The repository was empty, so the first repository commit created a README and a feature branch was opened for the implementation. The assignment was decomposed into four independently reviewable concerns: homepage, package/media presentation, grounded chat, and booking requests.

The live Greedy Adventures pages were checked before package data was added. The current published Pattaya and Mount Abu experience pages were used as the source of package names, prices, inclusions, altitude and duration. The general terms and contact page were also checked for booking, payment, participant and human-handoff details.

## Architecture decisions

- Next.js App Router: homepage and API routes live in the same deployable app.
- Vercel AI SDK: it provides the streaming UI hook and provider-neutral model interface. The Google provider is isolated in the chat route.
- Curated knowledge first: a small source dataset is easier to audit than a full RAG stack for this assignment. A keyword retriever selects relevant source records and passes them to Gemini with a strict grounded-answer system prompt.
- Booking separate from chat: the model cannot save a booking. The customer fills a form, reviews the details, and explicitly confirms. A separate server route validates the payload and inserts a pending record into Supabase.
- No false availability: there is no operator availability API in this repository. The interface therefore calls these booking requests, not confirmed reservations.
- No secret in the client: the Gemini key and Supabase service-role key are read only by server routes.

## Why the code is split this way

- lib/adventure-data.ts is the source of truth for package cards and booking validation.
- lib/knowledge.ts contains source-backed text and retrieval logic; this can later be upgraded to hybrid retrieval.
- components/ owns presentational UI and customer interaction state.
- app/api/chat/route.ts owns LLM access and answer grounding.
- app/api/bookings/route.ts owns validation and the only database write path.
- supabase/schema.sql defines the booking-request table.
- ai-log/ makes prompt history and AI coding constraints reviewable.

## Known limitations

The current public pages inspected expose official photographs and link to the experience gallery, but no stable direct video URL was available from the pages. The chat shows official photo cards and links to the page's full media gallery. Direct in-chat video playback should be wired once Greedy Adventures provides or exposes a stable video asset URL.

The keyword retriever is intentionally small and transparent, but it can miss paraphrases. Before production use, add tests for retrieval coverage, a larger curated FAQ corpus, rate limiting, and human review of the booking inbox.
