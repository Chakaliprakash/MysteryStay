<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&height=170&color=0:111827,55:164e63,100:0f766e&text=MysteryStay&fontColor=ffffff&fontSize=38&fontAlignY=42&desc=Project%20Overview%20%7C%20Prakash%20Chakali&descAlignY=67&descSize=14" width="100%" alt="MysteryStay banner"/>

[![Stars](https://img.shields.io/github/stars/Chakaliprakash/MysteryStay?style=flat-square)](https://github.com/Chakaliprakash/MysteryStay/stargazers) [![Forks](https://img.shields.io/github/forks/Chakaliprakash/MysteryStay?style=flat-square)](https://github.com/Chakaliprakash/MysteryStay/forks) [![Last Commit](https://img.shields.io/github/last-commit/Chakaliprakash/MysteryStay?style=flat-square)](https://github.com/Chakaliprakash/MysteryStay/commits)

# MysteryStay

<p><em>An intelligent masked hotel inventory platform built as a modular monolith with transactional booking and DSA-powered search.</em></p>

[Repository](https://github.com/Chakaliprakash/MysteryStay) · [Issues](https://github.com/Chakaliprakash/MysteryStay/issues) · [Developer portfolio](https://prakash-chakali-portfolio.vercel.app/)

<sub>Prakash Chakali · Project documentation</sub>

</div>

---

## Architecture Overview

MysteryStay is built as a **Modular Monolith** with clear bounded contexts:

- `auth`: JWT authentication, token rotation, and BCrypt encryption.
- `hotel`: Hotel onboarding, verification, and private inventory configurations.
- `inventory`: Daily room availability, capacity management, and optimistic locking.
- `deal`: Masked deal generation, discount pricing models, and clue generation.
- `search`: DSA-powered search engine using a PriorityQueue Top-$K$ ranking algorithm.
- `booking`: Transactional state engine with database row locking (`PESSIMISTIC_WRITE`) to prevent double-booking.
- `payment`: Razorpay sandbox payment gateway with HMAC webhook verification and idempotency keys.
- `analytics`: Occupancy analytics, deal velocity, and audit logs.

For detailed architecture decisions, see [`docs/architecture.md`](docs/architecture.md).

---

## Tech Stack

- **Backend**: Java 21, Spring Boot 3.3.5, Spring Security, Spring Data JPA, Hibernate (validate mode), Flyway, MySQL 8.4/9.x, Redis.
- **Frontend**: React, Vite, Tailwind CSS, Axios, Lucide React, React Router.
- **Testing**: JUnit 5, Mockito, Spring Boot Test, Testcontainers.
- **DevOps**: Docker, Docker Compose, Git.

---

## Quick Start (Local Development)

### Prerequisites
- JDK 21
- Apache Maven 3.9+
- Node.js 20+ & npm
- MySQL 8.4+

### 1. Backend Setup
```bash
cd backend
mvn clean test
mvn spring-boot:run
```
Backend starts on `http://localhost:8080`. Health check available at `http://localhost:8080/api/v1/health`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend starts on `http://localhost:5173`.

### 3. Docker Compose (Full Stack)
```bash
cd docker
docker compose up -d
```

---

## Founder & Engineering Leadership

### **Prakash Chakali — Founder & Developer**
> *"Discover Hidden Stays. Unlock Better Deals."*

I am a passionate Java developer focused on building scalable, user-friendly applications using Java, Spring Boot, React, and MySQL. I enjoy solving real-world problems through technology, exploring data structures and algorithms, and designing modern software experiences.

MysteryStay reflects my interest in combining innovative ideas with practical technology to make travel more affordable and accessible.


