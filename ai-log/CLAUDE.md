# AI coding guardrails

## Product boundaries

- Build a first-time skydiver assistant for Greedy Adventures, not a generic travel chatbot.
- Use the official source records in lib/adventure-data.ts and lib/knowledge.ts.
- Do not invent prices, inclusions, dates, availability, pickup costs, participant limits or safety guidance.
- Distinguish Pattaya from Mount Abu. Preserve THB and INR as published; never convert prices.
- If a fact is absent or conflicting, say so and direct the customer to the crew.
- Do not call a request a confirmed booking. The operator must confirm availability.

## Booking safety

- The model must never save bookings or invoke the booking endpoint.
- Only the explicit customer confirmation button may call POST /api/bookings.
- Validate all fields server-side. Reject past dates and unknown package IDs.
- Keep the Supabase service-role key server-side. Never prefix it with NEXT_PUBLIC_.
- Store the request as pending; do not take payment or promise a reserved slot.

## Engineering

- Keep page, presentation components, knowledge retrieval, chat API, and booking API separated.
- Prefer small, typed modules over one large component.
- Do not add a vector database until the knowledge corpus justifies it.
- Add new factual claims only with an official source URL.
- Run npm run typecheck, npm run lint, and npm run build after dependencies and secrets are available.
- Never add API keys, customer details or confidential data to commits.

## Visual direction

- Follow the live brand's restrained editorial layout and real experience photography.
- No orange, violet, gradients, sparkle icons or default chatbot template styling.
- Keep keyboard navigation and visible focus styles.
