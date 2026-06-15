# PAYO Project TODO - Progress Tracker

## Phase 1: Setup & Database ✓
- [x] Create root project structure directories: backend/, admin/, mobile/, contracts/, db/
- [x] Create .env.example with all vars (DB_URL, JWT_SECRET, BSC_RPC, etc.)
- [x] Create README.md with setup/run instructions
- [x] Create docker-compose.yml for PostgreSQL
- [x] Create db/schema.sql with all tables/indexes
- [ ] Create db/migrations/ folder

## Phase 2: Backend (NestJS) (In Progress)
- [x] Initialize backend/ with NestJS CLI equiv (package.json, src/app.module.ts)
- [x] Install deps: @nestjs/*, typeorm, pg, etc.
- [x] Implement auth module (register, OTP, login, PIN)
- [x] Add guards/interceptors (JWT, roles, logging)
- [x] Implement KYC module
- [x] Implement wallet module
- [x] Implement QR module
- [x] Implement transactions module (w/ blockchain service)
 - [x] Implement referral module
 - [x] Implement admin module
- [ ] Add rate limiting, Swagger, error handling

## Phase 3: Blockchain
- [ ] Create contracts/PAYO.sol (BEP20)
- [ ] Setup Hardhat (config, scripts/deploy.js)
- [ ] Backend integration: ethers.js service

## Phase 4: Admin Panel (Next.js)
- [ ] Init Next.js in admin/
- [ ] Dashboard page with charts
- [ ] User/KYC/Wallet/Transaction management pages
- [ ] Admin auth and API integration

## Phase 5: Mobile App (Flutter)
- [ ] Init Flutter project in mobile/
- [ ] Auth screens (OTP/PIN)
- [ ] Home, QR scan/generate, history screens
- [ ] API integration

## Phase 6: Integrations & Final
- [ ] Test full flows (register → tx)
- [ ] Add caching, queues if needed
- [ ] Security review
- [ ] Full README updates
- [ ] All checks complete - attempt_completion

Update this file after each step completion.

**Next step: Run backend to test auth/wallet/QR.**
`cd backend && npm run start:dev`
(First start Postgres, apply db/schema.sql)

