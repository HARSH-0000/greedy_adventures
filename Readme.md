# Greedy Adventures AI Booking Assistant

An AI-powered booking assistant built with Next.js, TypeScript, Google Gemini, and Supabase. It helps visitors explore skydiving experiences, compare packages, understand published information, and submit booking requests.

## Features

- **Responsive Homepage:** Adventure-focused landing page with destination and package information.
- **AI Chat Assistant:** Gemini-powered conversational interface with streamed responses.
- **Grounded Responses:** Retrieves relevant information from a curated knowledge base based on official Greedy Adventures sources.
- **Package Exploration:** Displays tandem skydiving packages for Pattaya, Thailand, and Mount Abu, India.
- **Media Gallery:** Provides official experience photos and links to destination galleries.
- **Booking Workflow:** Two-step booking process with customer details, review, and explicit confirmation.
- **Supabase Integration:** Stores submitted booking requests in PostgreSQL.
- **Booking Status:** New requests are stored with a `pending` status until manually confirmed by the crew.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js 16, React 19 |
| Language | TypeScript |
| AI Model | Google Gemini 3.8 Flash |
| AI SDK | Vercel AI SDK |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL |
| Validation | Zod |
| Deployment | Vercel |

## Architecture

```text
                  User
                   |
                   v
             Next.js Frontend
                   |
          +--------+--------+
          |                 |
          v                 v
     AI Chat UI        Booking Form
          |                 |
          v                 v
     Chat API           Booking API
          |                 |
          v                 v
     Gemini API         Validation
          |                 |
          v                 v
   Knowledge Base       Supabase DB
          |
          v
   Grounded Response
```

## Project Structure

```text
greedy_adventures/
│
├── app/
│   ├── api/
│   │   ├── chat/
│   │   └── bookings/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── chat/
│   ├── booking/
│   └── ...
│
├── lib/
│   ├── knowledge/
│   └── ...
│
├── supabase/
│   └── schema.sql
│
├── ai-log/
│   ├── prompts.md
│   ├── approach.md
│   ├── CLAUDE.md
│   ├── agents/
│   └── skills/
│
├── .env.example
├── package.json
└── README.md
```

## Prerequisites

- Node.js 22 or later
- npm
- Google AI Studio API key
- Supabase account and project

## Installation

Clone the repository:

```bash
git clone https://github.com/HARSH-0000/greedy_adventures.git
cd greedy_adventures
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env.local` file in the project root.

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_studio_key

SUPABASE_URL=https://your-project.supabase.co

SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

Replace the placeholder values with your actual credentials.

**Security:**
- Never commit `.env.local` to GitHub.
- Never expose the Supabase service-role key in frontend code.
- Do not use the `NEXT_PUBLIC_` prefix for secret credentials.

## Supabase Database Setup

1. Open your Supabase project.
2. Navigate to **SQL Editor**.
3. Click **New Query**.
4. Open `supabase/schema.sql` in your repository.
5. Copy the complete SQL content.
6. Paste it into the Supabase SQL Editor.
7. Click **Run**.

This creates the `booking_requests` table.

### Booking Table

The table stores:

| Column | Description |
|---|---|
| id | Unique booking identifier |
| created_at | Request creation timestamp |
| full_name | Customer name |
| email | Customer email |
| phone | Customer phone number |
| package_id | Selected package ID |
| package_name | Selected package |
| destination | Selected destination |
| currency | THB or INR |
| price_per_person | Package price |
| booking_date | Requested booking date |
| party_size | Number of participants |
| status | Booking request status |
| source | Request source |

## Run the Application

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript checks |

## AI Assistant Workflow

1. A visitor enters a question through the chat interface.
2. The backend retrieves relevant information from the curated knowledge base.
3. Relevant facts and source URLs are provided to Gemini.
4. Gemini generates a grounded response.
5. The response is streamed back to the frontend.

The assistant is instructed not to invent unsupported information and to direct visitors to the official team when necessary.

The current retrieval implementation uses lexical keyword matching rather than vector embeddings.

## Booking Workflow

1. The visitor selects a destination and package.
2. The visitor enters their name, email, phone number, date, and party size.
3. The visitor reviews the booking details.
4. The visitor explicitly confirms the booking request.
5. The frontend sends a request to `POST /api/bookings`.
6. The backend validates the submitted data using Zod.
7. The request is stored in Supabase with `pending` status.





