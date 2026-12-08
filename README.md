# 📦 Order & Inventory Management RESTful API Engine

Production-ready backend API dibangun menggunakan **TypeScript, Express, Prisma ORM, PostgreSQL, Docker, dan Zod**.

Proyek ini dirancang mengadopsi prinsip **Clean Modular Architecture**, **Repository Pattern + Dependency Injection**, **Role-Based Access Control (RBAC)**, **Atomic Database Transactions**, **Structured Logging**, **Automated Testing**, dan **OpenAPI / Swagger Documentation**.

---

## ✨ Key Engineering Highlights

Proyek ini dibangun sebagai implementasi mandiri praktik terbaik rekayasa backend modern:

- **Separation of Concerns & Testability:** Memisahkan konfigurasi aplikasi (`app.ts`) dari lifecycle server (`server.ts`) untuk mendukung integration testing via Supertest tanpa port conflict.
- **Repository Pattern & Dependency Injection:** Mengisolasi seluruh query Prisma di layer `repository/` dan menyuntikkannya via constructor ke `services/`, sehingga unit test berjalan cepat dengan mock tanpa menyentuh database asli.
- **Data Integrity & Atomic Transactions:** Menggunakan `prisma.$transaction` dengan `TransactionClient` terpropagasi di proses checkout untuk menjamin operasi _all-or-nothing_ (stok otomatis rollback jika salah satu item gagal).
- **Security & RBAC:** Hashing password menggunakan Bcrypt, autentikasi stateless JWT, serta middleware `roleGuard` dinamis untuk memisahkan hak akses `CUSTOMER` dan `ADMIN`.
- **Observability & Automated CI:** Structured logging (Pino + Morgan), centralized error handling (Zod, AppError, & Prisma codes), serta GitHub Actions CI yang otomatis menjalankan build & seluruh test suite di setiap push/PR.

---

## 🛠️ Tech Stack & Engineering Practices

- **Runtime & Language:** Node.js & TypeScript (`strict: true`, ES Modules / `NodeNext`)
- **Framework:** Express.js v5
- **Database & ORM:** PostgreSQL (Dockerized) & Prisma ORM v6
- **Validation:** Zod Schema Validation
- **Authentication & Security:** JWT (JSON Web Token), Bcrypt Password Hashing, & Dynamic RBAC (`CUSTOMER` vs `ADMIN`)
- **Architecture Pattern:** Layered Architecture (`Route` ➡️ `Controller` ➡️ `Service` ➡️ `Repository`) + Dependency Injection
- **Logging & Error Handling:** Pino (JSON Structured Logger), Morgan (HTTP Request Logger), Centralized Error Handler (Zod, AppError, Prisma `P2002`/`P2025`/`P2003`), & 404 Handler
- **Testing & CI:** Vitest, Supertest, Mocking, & GitHub Actions CI (`npm run build` + `npm test`)
- **API Documentation:** OpenAPI 3.0 & Swagger UI (`/api-docs`)

---

## 📂 Project Structure & Folder Responsibilities

```text
capstone_myself/
├── .github/workflows/
│   └── ci.yml                 # GitHub Actions CI pipeline (build, typecheck, & automated tests)
├── docs/
│   ├── capstone_technical_specification.md  # Spesifikasi teknis, ERD, & kontrak API
│   └── openapi.yaml           # Definisi OpenAPI 3.0 untuk Swagger UI
├── prisma/
│   ├── migrations/            # Riwayat migrasi skema database PostgreSQL
│   └── schema.prisma          # Definisi model database (User, Product, Order, OrderItem)
├── src/
│   ├── config/                # Inisialisasi instance eksternal (Prisma singleton & Pino logger)
│   ├── controllers/           # HTTP handlers: validasi request, panggil service, & kirim response JSON
│   ├── errors/                # Custom AppError class untuk error bisnis & status code HTTP
│   ├── middlewares/           # authMiddleware (JWT), roleGuard (RBAC), errorHandler, & notFoundHandler
│   ├── repository/            # Data access layer: seluruh query Prisma & transaksi database terisolasi di sini
│   ├── routes/                # Definisi Express Router & Composition Root (merakit Repo -> Service -> Controller)
│   ├── services/              # Pure business logic (validasi stok, kalkulasi order, atomic $transaction, hashing)
│   ├── types/                 # TypeScript global declarations (augmentasi `req.user` pada Express Request)
│   ├── validation/            # Schema validasi input Zod & exported inferred types
│   ├── app.ts                 # Konfigurasi Express app, middlewares, routes, & Swagger UI (tanpa listen)
│   └── server.ts              # Entrypoint server (`app.listen`) & graceful shutdown handler
├── test/                      # Automated unit & integration tests (Vitest + Supertest)
├── .env.example               # Template environment variables
├── docker-compose.yml         # Konfigurasi container PostgreSQL
├── tsconfig.json              # Konfigurasi TypeScript (termasuk folder src/ dan test/)
└── tsconfig.build.json        # Konfigurasi khusus build produksi (hanya compile src/ ke dist/)
```

---

## 🚀 Getting Started

### 1. Prerequisites

Pastikan Anda telah menginstal:

- [Node.js](https://nodejs.org/) (v18+)
- [Docker & Docker Compose](https://www.docker.com/)

### 2. Environment Setup

Salin file konfigurasi template `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Sesuaikan konfigurasi port, kredensial database, dan `JWT_SECRET` di file `.env`.

### 3. Install Dependencies

```bash
npm install
```

### 4. Menjalankan Database & Migrasi (Docker + Prisma)

Nyalakan container PostgreSQL, lalu jalankan migrasi database:

```bash
docker compose up -d
npx prisma migrate dev
```

### 5. Menjalankan Server Development

```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`.

### 6. Menjalankan Automated Tests & Build

```bash
npm test       # Menjalankan seluruh unit & integration tests (Vitest + Supertest)
npm run build  # Compile TypeScript produksi ke folder dist/
```

---

## 📖 Interactive API Documentation (Swagger UI)

Saat server berjalan (`npm run dev`), buka browser dan akses:
👉 **`http://localhost:5000/api-docs`**

Anda dapat melihat seluruh endpoint, skema request/response, serta langsung menguji API menggunakan tombol **Authorize 🔒** dengan JWT Token.

---

## 📋 Project Specification

Dokumentasi lengkap mengenai latar belakang bisnis, ERD, dan rubrik arsitektur dapat dilihat pada:
👉 [Technical Specification](./docs/capstone_technical_specification.md)
