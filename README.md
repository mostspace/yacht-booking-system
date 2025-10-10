# Yacht Booking System

A mini booking application built with Next.js, TypeScript, and Tailwind CSS. Users can view existing yacht bookings and create new ones with validation.

## Features

- View all yacht bookings in a responsive table
- Create new bookings with a form
- Validation for dates, required fields, and price
- Error and success state handling
- Modern UI with Tailwind CSS
- TypeScript for type safety

## Tech Stack

- Next.js 15.5.4 (App Router)
- TypeScript
- Tailwind CSS 4
- JSON file storage (can be replaced with a database)
- Next.js API Routes

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

## Installation & Setup

1. Clone or download the repository

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at http://localhost:3000

The app will create a `data` directory and `bookings.json` file automatically on first run.

## Project Structure

```
├── app/
│   ├── api/bookings/route.ts    # API endpoints
│   └── page.tsx                 # Main page
├── components/
│   ├── BookingForm.tsx          # Form component
│   └── BookingsList.tsx         # Table component
├── lib/
│   └── bookings-storage.ts      # Data layer
├── types/
│   └── booking.ts               # Type definitions
└── data/
    └── bookings.json            # Data storage
```

## API Endpoints

### GET /api/bookings
Returns all bookings.

Response (200 OK):
```json
[
  {
    "id": "1728567890123abc",
    "customer_name": "John Doe",
    "yacht_name": "Sea Breeze",
    "start_date": "2025-10-15",
    "end_date": "2025-10-20",
    "price": 5000
  }
]
```

### POST /api/bookings
Creates a new booking.

Request:
```json
{
  "customer_name": "Jane Smith",
  "yacht_name": "Ocean Dream",
  "start_date": "2025-11-01",
  "end_date": "2025-11-07",
  "price": 7500
}
```

Response (201 Created):
```json
{
  "id": "1728567890456def",
  "customer_name": "Jane Smith",
  "yacht_name": "Ocean Dream",
  "start_date": "2025-11-01",
  "end_date": "2025-11-07",
  "price": 7500
}
```

Validation:
- All fields are required
- end_date must be after start_date
- price must be a positive number

## Testing

1. Start the dev server
2. The homepage shows existing bookings
3. Use the form to create a new booking
4. Try invalid dates or missing fields to test validation

## Data Storage

Uses a JSON file for storage (data/bookings.json). Good for development and testing.

For production you'd want a real database like PostgreSQL or MySQL. The storage layer is in `lib/bookings-storage.ts` so it's easy to swap out.

## Production Considerations

Things to add for production:
- Replace JSON storage with a database
- Add authentication
- Prevent double-booking same yacht
- Add error tracking (Sentry, etc.)
- Implement logging
- Write tests
- Use environment variables
- Rate limiting

## Architecture Note

Built with Next.js as requested. The test mentioned separating frontend and backend for bonus points, but Next.js gives us some advantages:
- Single deployment
- Built-in API routes
- Easy type sharing between client and server
- Better performance

The code keeps things separated though:
- API logic in app/api/
- UI components separate
- Data layer abstracted in lib/
- Types in types/

So if needed, could extract the API into a separate service later.

## Questions?

If you have questions, reach out to ondrej.h@day8.com
