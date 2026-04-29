# 💌 Confession.love

A beautiful, private, and ephemeral love confession platform. Write heartfelt messages, dress them in animated themes, and share them as private links.

![Confession Preview](https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200&h=400)

## ✨ Features

- **Beautiful Themes**: Choose from 8 curated themes with Canvas-based particle effects (petals, stars, sparkles, etc.).
- **Premium Typography**: High-quality font pairings (Cormorant Garamond, Fraunces, Syne) for an editorial look.
- **Privacy First**: One person, one message. SHA-256 IP hashing for views and reactions. No social feeds.
- **Ephemeral**: Optional self-destructing links.
- **Guest Mode**: Create confessions instantly; claim them later by signing up.
- **Interactive Reactions**: recipients can react with emojis with optimistic UI updates.
- **Dynamic OG Images**: Automatically generated social previews for every confession.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, React 19)
- **API Layer**: [tRPC v11](https://trpc.io/)
- **Authentication**: [Better Auth](https://better-auth.com/)
- **Database**: [Drizzle ORM](https://orm.drizzle.team/) + [Neon Postgres](https://neon.tech/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [TanStack Query](https://tanstack.com/query)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/CommonCapital/Confess-in-Love.git
cd confession.love
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory and fill in the following:

```env
# Database
DATABASE_URL=
DATABASE_URL_UNPOOLED=

# Better Auth
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

# OAuth (Optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Setup

```bash
npm run db:push
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## 🎨 Themes

The platform includes a built-in theme engine in `lib/themes.ts`. You can easily add new themes by defining a background, text color, and particle type.

## 🛡️ License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---
Built with ❤️ by [Your Name]
# Confess-in-Love
