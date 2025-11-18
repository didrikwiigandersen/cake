# Cake

![Cake Landing Page](./public/image_for_readme.png)

**Cake**  is a unified event platform that revolutionizes how people create, discover, and participate in events.

## The Problem

Event ticketing and booking systems are fragmented. Every person or business has their own booking system, making it difficult to discover events, manage invitations, and coordinate social experiences. Cake solves this by providing a single, unified platform where everything happens in one place.

## What Makes Cake Unique

Cake is the **facilitator of events**—a platform that brings together event creators and participants in a seamless, personalized experience. Whether you're planning a birthday party, offering surfing lessons, organizing a festival, or running a bike rental business, Cake provides the tools you need.

### Key Features

- **Unified Platform**: All events in one place—no more fragmented booking systems
- **Smart Discovery**: Search event types, filter by proximity, and get personalized recommendations
- **Highly Customizable Events**: Build events tailored to your needs using modular widgets
- **Social Network Integration**: Connect with organizers and friends, see events from people you follow
- **QR Code Ticketing**: Generate and scan QR codes for seamless event check-ins

## Event Customization

Cake features a flexible widget-based system that allows you to customize events for any purpose:

### Available Widgets

- **Payment Solution**: Accept payments for tickets, lessons, rentals, and more
- **Age Restriction**: Set age requirements for your events
- **Auto-Grouping**: Automatically organize participants into groups
- **Media**: Add images and videos to showcase your event
- **Chat**: Enable communication between organizers and participants
- **Ticketing**: Create and manage tickets with QR code generation
- **Agenda**: Build detailed schedules for multi-day or complex events

### Use Cases

**Informal Events** (e.g., birthday parties):
- Simple date, time, and location
- Optional chat and media sharing
- No payment or age restrictions needed

**Business Events** (e.g., bike rentals, lessons):
- Recurring event support
- Ticketing with QR codes
- Payment processing
- Communication tools

**Large Events** (e.g., festivals, sports games):
- Full agenda management
- Advanced ticketing
- Group organization
- Media galleries

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cake-web
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Set up environment variables:
Create a `.env.local` file with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

![Next.js](https://skillicons.dev/icons?i=nextjs,react,ts,supabase,postgresql,tailwind,vercel)

### Core Technologies

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Supabase](https://supabase.com/)** - Backend, authentication, and database
- **[PostgreSQL](https://www.postgresql.org/)** - Database (via Supabase)
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling

### UI & Components

- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[Lucide React](https://lucide.dev/)** - Icon library
- **[React Hook Form](https://react-hook-form.com/)** - Form management
- **[Zod](https://zod.dev/)** - Schema validation

### Additional Libraries

- **[TipTap](https://tiptap.dev/)** - Rich text editor
- **[Recharts](https://recharts.org/)** - Chart library
- **[date-fns](https://date-fns.org/)** - Date utilities
- **[Vitest](https://vitest.dev/)** - Testing framework

## 📝 Project Structure

```
cake-web/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── (auth)/       # Authentication routes
│   │   ├── (main)/       # Main application routes
│   │   └── api/          # API routes
│   ├── components/       # React components
│   │   └── ui/          # UI components
│   ├── lib/             # Utility libraries
│   ├── hooks/           # Custom React hooks
│   └── utils/           # Helper functions
├── public/              # Static assets
└── __tests__/           # Test files
```

## Testing

Run tests with:
```bash
npm test
# or
yarn test
# or
pnpm test
```

## License

This project is private and proprietary.

## Contributing

This is a private project. For questions or collaboration, please contact me.

---

**Cake** - Discover where it's happening. Social experiences based on your network.
