# PAYO - Wallet-to-Wallet QR Payment System

Production-ready fintech app with mobile (Flutter), admin (Next.js), backend (NestJS), PostgreSQL, BEP-20 blockchain.

## Quick Start (Development)

1. **Database Setup**
   ```
   docker-compose up -d postgres
   ```

2. **Backend (NestJS)**
   ```
   cd backend
   npm install
   # Copy .env.example to .env and update values
   npm run migration:up  # Or manually run db/schema.sql
   npm run start:dev
   ```
   APIs: http://localhost:3000/api

3. **Admin Panel (Next.js)**
   ```
   cd admin
   npm install
   npm run dev
   ```
   http://localhost:3001

4. **Mobile (Flutter)**
   ```
   cd mobile
   flutter pub get
   flutter run
   ```

5. **Blockchain**
   ```
   cd contracts
   npm install
   npx hardhat compile
   npx hardhat run scripts/deploy.js --network bscTestnet
   # Update backend .env with CONTRACT_ADDRESS
   ```

## Production Deployment
- Use PM2/Docker for backend
- Vercel for admin
- App stores for mobile
- Migrate DB with TypeORM
- Use proper secrets management

## API Docs
Swagger: http://localhost:3000/api/docs

## Folder Structure
- `backend/`: NestJS APIs
- `admin/`: Next.js dashboard
- `mobile/`: Flutter app
- `contracts/`: Solidity + Hardhat
- `db/`: Schema/migrations

See TODO.md for build progress.

