# Manual Testing Checklist for Bug Fixes

## Setup
1. Run `npm run dev` to start the development server
2. Open http://localhost:3000 in your browser
3. Open browser DevTools Console and Network tabs

## Test Case 1: Date Validation (Issue #3)
### Steps:
1. Click "Ask the crew" to open chat
2. Click on any package's "Choose" button
3. Try entering a past date (e.g., yesterday)
4. Try submitting - should show error "Booking date must be today or in the future"
5. Enter today's date or future date
6. Complete the form and proceed

### Expected Result:
- ✅ Past dates are rejected with clear error message
- ✅ Today and future dates are accepted
- ✅ Invalid date formats show appropriate errors

## Test Case 2: Party Size Warning (Issue #4)
### Steps:
1. Open booking form for any package
2. Look at the "Number of people" field
3. Check for warning message below the dropdown

### Expected Result:
- ✅ Warning message visible: "Weight restrictions apply per person. The crew will confirm eligibility."
- ✅ Message appears in gray text below the select dropdown

## Test Case 3: Package ID Validation (Issue #5)
### Steps:
1. Open DevTools Console
2. Run this code:
```javascript
fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    packageId: 'invalid-package-id',
    date: '2026-12-31',
    partySize: 1,
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+1234567890'
  })
}).then(r => r.json()).then(console.log)
```

### Expected Result:
- ✅ Returns 400 error with "Invalid package selection" message
- ✅ Request is rejected before database check

## Test Case 4: Booking State Reset (Issue #6)
### Steps:
1. Select a package and fill out the booking form
2. Enter: Name="John Doe", Email="john@example.com", Phone="1234567890", Date=tomorrow
3. Click "Review request"
4. Click "Confirm booking request"
5. Wait for success message
6. Click "Close" on booking panel
7. Select the same package again
8. Check all form fields

### Expected Result:
- ✅ All form fields are empty (not showing previous data)
- ✅ Party size is reset to 1
- ✅ No residual data from previous booking

## Test Case 5: Currency Symbol Search (Issue #8)
### Steps:
1. In the chat input, type: "How much in ฿"
2. Send the message
3. Check the response
4. Try another query: "Price in ₹"
5. Check the response

### Expected Result:
- ✅ Assistant provides relevant price information
- ✅ Knowledge base correctly retrieves Thai Baht (฿) prices
- ✅ Knowledge base correctly retrieves Indian Rupee (₹) prices
- ✅ No "no verified information" errors for currency queries

## Test Case 6: Form State After Error
### Steps:
1. Fill out booking form completely
2. Modify the date in DevTools to a past date before submission
3. Try to submit
4. After error, close the booking panel
5. Reopen the same package

### Expected Result:
- ✅ Form is reset even after validation error
- ✅ No stale error messages persist

## Test Case 7: Multiple Bookings
### Steps:
1. Complete a full booking for Package A
2. After success, close the panel
3. Open Package B
4. Check the form state
5. Fill different data
6. Complete the booking

### Expected Result:
- ✅ Each booking starts with clean state
- ✅ No cross-contamination between bookings
- ✅ Each submission works independently

## Automated API Tests (Optional)
Run these in DevTools Console:

```javascript
// Test 1: Valid booking
fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    packageId: 'pattaya-eco',
    date: '2026-12-25',
    partySize: 2,
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+66123456789'
  })
}).then(r => r.json()).then(console.log)

// Test 2: Past date
fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    packageId: 'pattaya-eco',
    date: '2020-01-01',
    partySize: 1,
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+66123456789'
  })
}).then(r => r.json()).then(console.log)

// Test 3: Invalid package
fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    packageId: 'fake-package',
    date: '2026-12-25',
    partySize: 1,
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+66123456789'
  })
}).then(r => r.json()).then(console.log)
```

## Sign-Off Checklist
- [ ] All test cases executed
- [ ] All expected results verified
- [ ] No console errors observed
- [ ] TypeScript compilation successful
- [ ] Application builds without errors
- [ ] No regression in existing features