# 💌 Whisper

A beautiful, private, and ephemeral love confession platform. Write heartfelt messages, dress them in atmospheric themes, and share them as private links.

**Live Demo:** [https://confess-in-love-bjh17g7am-nursans-projects.vercel.app](https://confess-in-love-bjh17g7am-nursans-projects.vercel.app)

![Whisper Logo](/logo-4.png)


## ✨ Features

- **Atmospheric & Organic Design**: Moving away from flat interfaces toward a deeply human, premium aesthetic with glowing backgrounds and fluid geometry.
- **Aura Theme Engine**: Custom radial gradients that create a "living" interface with depth and light.
- **Premium Typography**: Built with **Plus Jakarta Sans** for a modern, luxury brand feel.
- **Privacy First**: One person, one message. SHA-256 IP hashing for views and reactions. No social feeds.
- **Ephemeral**: Optional self-destructing links.
- **Guest Mode**: Create confessions instantly; claim them later by signing up.
- **Interactive Reactions**: Recipients can react with emojis with optimistic UI updates.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **API Layer**: [tRPC v11](https://trpc.io/)
- **Authentication**: [Better Auth](https://better-auth.com/)
- **Database**: [Drizzle ORM](https://orm.drizzle.team/) + [Neon Postgres](https://neon.tech/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/CommonCapital/Confess-in-Love.git
cd Confess-in-Love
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

# OAuth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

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

## 🛡️ License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contributing

Contributions are welcome! This is an open-source project, and we value your feedback and features.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---
Built with ❤️ by [Whisper Contributors]


