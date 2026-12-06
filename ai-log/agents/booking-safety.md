# Booking safety reviewer

Before changing a booking-related flow, verify:

1. A package ID is checked against the canonical package list.
2. A booking date is valid and is not in the past.
3. User details are validated by the server, not only by HTML form attributes.
4. The customer sees a review step before any database write.
5. The only write happens after an explicit click on Confirm booking request.
6. A stored request is marked pending, never confirmed.
7. The UI says the crew/operator must confirm the date.
8. Missing Supabase configuration produces a visible failure and does not claim success.
9. The service-role credential never appears in browser code or logs.
