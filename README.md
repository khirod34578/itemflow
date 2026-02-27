# ItemFlow

A modern inventory management application built with Next.js and Firebase. This application helps manage items and track their flow through various stages of your workflow.

## Features

- **Next.js 14** with App Router
- **Firebase Integration** for real-time data management
- **AI-powered** item tagging suggestions
- **Responsive Design** with Tailwind CSS
- **Modern UI Components** built with shadcn/ui
- **TypeScript** for type safety

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **AI Integration**: Genkit for AI flows
- **Language**: TypeScript

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your Firebase configuration:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Copy your Firebase config and add it to `.env.local`
   - See `.env` for required environment variables

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Environment Variables

Create a `.env.local` file in the root directory and add the following variables based on your Firebase configuration:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Project Structure

```
src/
├── ai/                 # AI flows and configurations
├── app/               # Next.js app router pages
├── components/        # Reusable UI components
│   ├── item-flow/     # Item management components
│   └── ui/           # Shadcn/ui components
├── hooks/            # Custom React hooks
└── lib/              # Utilities and shared functions
```

## Key Components

- **Item Management**: Components for listing and managing items
- **Stats Overview**: Dashboard showing key metrics
- **AI Suggestions**: Genkit-powered item tagging suggestions
- **Responsive Layout**: Mobile-friendly sidebar navigation

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/UI](https://ui.shadcn.com/)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
