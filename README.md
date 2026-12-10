<div align="center">

# 🎯 VibeSpot

### *Your city, your spot.*

**A community-powered place, event, and city-guide discovery platform built for Dhaka.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-0EA5E9?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Laravel](https://img.shields.io/badge/Laravel-13.0-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com/)
[![PHP](https://img.shields.io/badge/PHP-8.5-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-19-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-8-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

[Features](#-features) •
[Tech Stack](#-tech-stack) •
[Architecture](#-architecture) •
[Getting Started](#-getting-started) •
[API Reference](#-api-reference) •
[Project Structure](#-project-structure)

</div>

---

## ✨ Overview

**VibeSpot** helps locals and visitors discover the best cafés, rooftops, heritage landmarks, parks, live shows, and neighbourhood guides across Dhaka. Powered by a Next.js App Router frontend and a Laravel REST API backed by PostgreSQL and Redis, VibeSpot delivers a responsive, dark/light-themed experience across phones, tablets, and desktops.

---

## 🌟 Features

### 🧭 Discovery & Editorial
- **Smart Place & Event Discovery** — Browse curated venues and ongoing/upcoming events with live search, category pills, Dhaka thana/area filters, and rating sorts.
- **Rich Detail Views** — Full venue profiles with operating hours (highlighting today in `Asia/Dhaka` time), BDT budget tiers, Google Maps directions, tags, and similar recommendations.
- **City Guides & Blog** — Featured editorial stories and neighbourhood guides with clean typography and tag filtering.
- **Fully Responsive Design** — Crafted for every viewport from 320px phones to ultrawide monitors, with dark and light themes.

### 💬 Community & Personalization
- **Reviews & Ratings** — Post, edit, and delete 1–5 star reviews with live aggregate rating updates.
- **Check-Ins** — Check in at venues and events (with a 24-hour cooldown timer) and track your visit history.
- **Wishlist & Dashboard** — Bookmark favourite places and events and view personalized recommendations, stats, and upcoming saved events on your dashboard.
- **Notifications & Auth** — Real-time-polled activity notifications, email/password authentication via Laravel Sanctum, and one-click Google OAuth via Laravel Socialite.

### 🛡️ Admin Console
- **Analytics Dashboard** — Interactive Recharts visualizations for user growth, review activity, and category diversity.
- **Full CRUD Management** — Manage places, events, blog posts (with featured story toggle), user accounts (ban/unban), and review moderation.
- **Mobile-Ready Admin UX** — Responsive horizontal navigation bar and mobile card views on small screens, expanding to a full sidebar and sortable tables on desktop.

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Next.js** | `^16.5.1` | App Router framework, SSR, standalone Docker builds |
| **React** | `^19.3.1` | Component UI library |
| **TypeScript** | `^6.0.0` | Static type safety |
| **Tailwind CSS** | `^4.3.5` | Utility-first styling (`@tailwindcss/postcss`) |
| **Motion** | `^15.0.2` | Smooth UI transitions & animations (`motion/react`) |
| **Lucide React** | `^1.89.0` | Crisp icon system |
| **Recharts** | `^3.11.3` | Admin analytics charts |
| **ESLint** | `^10.0.1` | Code linting (`eslint-config-next` `^16.5.1`) |

### Backend
| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Laravel** | `^13.0` | RESTful API framework & Eloquent ORM |
| **PHP** | `^8.4` / `8.5` | Backend runtime (PHP 8.5 FPM in Docker with built-in OPcache) |
| **Laravel Sanctum** | `^4.5` | Bearer token API authentication |
| **Laravel Socialite** | `^5.33` | Google OAuth authentication |
| **PHPUnit** | `^13.5` | Automated feature & unit testing |
| **Vite** | `^8.4.2` | Backend asset bundling (`laravel-vite-plugin` `^3.2.1`) |

### Infrastructure & Services
| Service | Version | Role |
| :--- | :--- | :--- |
| **Node.js** | `26 LTS` | Frontend build & runtime (`node:26-alpine`) |
| **PostgreSQL** | `19` | Primary relational database (`postgres:19-alpine`) |
| **Redis** | `8` | Cache, sessions & queues (`redis:8-alpine` + `phpredis`) |
| **Nginx** | `Alpine` | Reverse proxy routing `/` to Next.js and `/api` to PHP-FPM |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    Client["Browser / Mobile"] --> Nginx["Nginx Reverse Proxy (:80 / :443)"]
    Nginx -->|"/"| Frontend["Next.js 16.5 (Node 26 LTS :3000)"]
    Nginx -->|"/api"| Backend["Laravel 13 (PHP 8.5-FPM :9000)"]
    Frontend -.->|"SSR API Fetch"| Nginx
    Backend --> Postgres[("PostgreSQL 19 (:5432)")]
    Backend --> Redis[("Redis 8 (:6379)")]
```

---

## 🚀 Getting Started

### Option A: Docker (Recommended)

> **Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Compose v2).

1. **Clone the repository**
   ```bash
   git clone https://github.com/tarek-codes/vibespot.git
   cd vibespot
   ```

2. **Start the entire stack**
   - **Linux / macOS:**
     ```bash
     chmod +x docker-quickstart.sh
     ./docker-quickstart.sh
     ```
   - **Windows:**
     ```powershell
     .\docker-quickstart.bat
     ```
   - **Or manually with Docker Compose:**
     ```bash
     cp docker-compose.override.yml.example docker-compose.override.yml
     docker compose up -d --build
     ```

3. **Access the running services**

   | Service | URL | Stack |
   | :--- | :--- | :--- |
   | **Web App** | http://localhost | Next.js 16.5 + React 19.3 |
   | **REST API** | http://localhost/api | Laravel 13 + PHP 8.5 |
   | **PostgreSQL** | `localhost:5432` | PostgreSQL 19 |
   | **Redis** | `localhost:6379` | Redis 8 |

<details>
<summary><strong>🧰 Useful Makefile Commands</strong></summary>

```bash
make up              # Start all containers in detached mode
make down            # Stop and remove containers
make rebuild         # Rebuild images from scratch (--no-cache)
make logs            # Follow logs across all services
make migrate-fresh   # Wipe database, run migrations & seed sample data
make test            # Run Laravel PHPUnit test suite
make php-shell       # Open shell inside PHP container
make db-shell        # Open psql inside PostgreSQL container
make tinker          # Launch Laravel Tinker REPL
make help            # Show all available targets
```

</details>

---

### Option B: Local Development (Without Docker)

> **Prerequisites:** PHP `8.4+` (8.5 recommended), Composer, Node.js `24+` (26 LTS recommended), PostgreSQL `18+` (19 recommended), and Redis `7+` (8 recommended).

#### 1. Backend Setup
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# Configure DB_* and GOOGLE_* variables in backend/.env
php artisan migrate --seed
php artisan serve
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
# Create frontend/.env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:8000/api
npm run dev
```

#### 🧪 Demo Account
For quick exploration, the login page includes a one-click **Autofill** button for the seeded demo account:
- **Email:** `demo@vibespot.com`
- **Password:** `password`

---

## 📡 API Reference

All API endpoints are prefixed with `/api`. Protected routes require a Sanctum `Authorization: Bearer <token>` header.

<details>
<summary><strong>Public Discovery & Authentication Endpoints</strong></summary>

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user account |
| `POST` | `/auth/login` | Authenticate user & receive Sanctum token |
| `POST` | `/auth/admin-login` | Authenticate administrator |
| `GET` | `/auth/google/redirect` | Initiate Google OAuth flow |
| `GET` | `/auth/google/callback` | Handle Google OAuth callback |
| `GET` | `/discovery/stats` | Category counts & discovery stats |
| `GET` | `/places` | List & filter places (`search`, `category`, `area`, `sort`) |
| `GET` | `/places/{id}` | Get place details & reviews |
| `GET` | `/events` | List & filter events |
| `GET` | `/events/{id}` | Get event details & reviews |
| `GET` | `/blog` | List published city guides |
| `GET` | `/blog/{slug}` | Read a blog post by slug |
| `GET` | `/reviews` | List reviews (filterable by `place_id` / `event_id`) |

</details>

<details>
<summary><strong>Authenticated User Endpoints (Sanctum)</strong></summary>

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/auth/me` | Fetch current authenticated user & role |
| `POST` | `/auth/logout` | Revoke current access token |
| `POST` | `/profile` | Update profile details & avatar photo |
| `GET` | `/profile/activity` | Fetch user stats, reviews, wishlist & check-ins |
| `POST` / `PUT` / `DELETE` | `/reviews`, `/reviews/{id}` | Create, edit, or delete own review |
| `GET` / `POST` | `/wishlist`, `/wishlist/ids`, `/wishlist/toggle` | Manage saved places & events |
| `GET` / `POST` | `/check-ins`, `/check-ins/status` | Record & query venue/event check-ins |
| `GET` / `POST` | `/notifications`, `/{id}/read`, `/read-all`, `/clear-all` | Manage user notifications |

</details>

<details>
<summary><strong>Admin Endpoints (Sanctum + Admin Role)</strong></summary>

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/admin/stats` | Platform metrics, growth & category analytics |
| `CRUD` | `/admin/places` | Full place management |
| `CRUD` | `/admin/events` | Full event management |
| `CRUD` | `/admin/blog-posts` | Full blog & featured article management |
| `GET` / `POST` | `/admin/users`, `/admin/users/{id}/toggle-status` | List users & toggle active/banned state |
| `GET` / `DELETE` | `/admin/reviews`, `/admin/reviews/{id}` | Moderate & remove reviews |

</details>

---

## 🗄️ Database Schema

| Table | Key Columns |
| :--- | :--- |
| **`users`** | `id`, `display_name`, `email`, `profile_photo_url`, `bio`, `location`, `is_active` |
| **`admins`** | `id`, `display_name`, `email`, `profile_photo_url`, `bio`, `location` |
| **`places`** | `id`, `name`, `category`, `area_name`, `area_zone`, `address`, `description`, `budget_tier`, `budget_label`, `budget_range`, `operating_hours`, `tags`, `is_published` |
| **`events`** | `id`, `title`, `category`, `area_name`, `event_date`, `end_date`, `start_time`, `end_time`, `price_type`, `price_amount`, `organiser_name`, `ticket_url` |
| **`reviews`** | `id`, `user_id`, `place_id`, `event_id`, `rating`, `body` |
| **`check_ins`** | `id`, `user_id`, `place_id`, `event_id`, `checked_in_at` |
| **`wishlist_items`** | `id`, `user_id`, `place_id`, `event_id` |
| **`blog_posts`** | `id`, `author_id`, `slug`, `title`, `excerpt`, `body`, `featured_image_url`, `tags`, `is_published`, `is_featured`, `published_at` |
| **`notifications`** | `id`, `user_id`, `type`, `title`, `message`, `is_read` |

---

## 📁 Project Structure

```text
vibespot/
├── frontend/                     # Next.js 16.5 + React 19.3 + Tailwind CSS 4.3
│   ├── public/photos/            # Curated Dhaka venue & event imagery
│   └── src/
│       ├── app/
│       │   ├── (auth)/           # Login, register, admin-login, OAuth callback
│       │   ├── admin/            # Protected admin console (dashboard, places, events, blog, reviews, users)
│       │   ├── blog/             # Editorial guides & article pages
│       │   ├── dashboard/        # Personalized user dashboard
│       │   ├── events/           # Event listings & event detail pages
│       │   ├── places/           # Place discovery & venue detail pages
│       │   ├── profile/          # Profile editor & activity tabs
│       │   ├── wishlist/         # Bookmarked places & events
│       │   ├── globals.css       # Design tokens, dark/light themes & utilities
│       │   ├── layout.tsx        # Root layout, fonts, theme init & viewport config
│       │   └── page.tsx          # Landing page
│       ├── components/
│       │   ├── admin/            # TablePagination
│       │   ├── cards/            # PlaceCard, EventCard
│       │   ├── filters/          # CompactFilters
│       │   ├── landing/          # HeroHeadline, FindSpot, Photo, Reveal
│       │   ├── reviews/          # ReviewSection, ReviewForm, ReviewList
│       │   ├── shared/           # Navbar, Footer, Logo, Modal, ConfirmModal, NotificationsDropdown, DetailHeader, Facts
│       │   └── sliders/          # CategorySlider
│       ├── constants/            # Dhaka thanas/areas
│       ├── context/              # AuthContext
│       └── lib/                  # API URL helpers
├── backend/                      # Laravel 13 + PHP 8.5 REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/ # Public, user & admin API controllers
│   │   └── Models/               # Eloquent models
│   ├── database/                 # PostgreSQL migrations, seeders & factories
│   ├── docker/                   # PHP & PHP-FPM configuration
│   └── routes/                   # api.php & web.php
├── nginx/                        # Nginx reverse proxy configuration
├── docker-compose.yml            # Full multi-container stack
├── Makefile                      # Convenience Docker & Laravel commands
├── QUICKSTART.md                 # 30-second Docker quick start
└── DOCKER.md                     # Detailed Docker & production deployment guide
```

---

## 📚 Additional Documentation

- **[QUICKSTART.md](QUICKSTART.md)** — Fast 30-second Docker setup and troubleshooting tips.
- **[DOCKER.md](DOCKER.md)** — Detailed container architecture, environment variables, and production deployment notes.

---

<div align="center">
  <sub>Built with care in Dhaka • Licensed under the MIT License</sub>
</div>
