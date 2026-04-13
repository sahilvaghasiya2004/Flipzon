# Ecommerce App Fix & MySQL Migration - TODO

## Status: 1/18 ✅ TODO.md created

**Logical Steps from Approved Plan:**

### Phase 1: Dependencies & Config (2/2) ✅
- [x] Create TODO.md
- [x] Update package.json (add mysql2, remove pg)

### Phase 2: Database Setup (3/3) ✅
- [x] Create .env with MySQL config
- [x] Rewrite src/config/db.js for mysql2 createPool
- [x] Create schema.sql with MySQL tables

### Phase 3: Server & Core Backend (4/4) ✅
- [x] Create backend/index.js (Express server + routes)
- [x] Fix product.controller.js (MySQL queries)
- [x] Fix cart.controller.js (MySQL queries) 
- [x] Create middleware/auth.js (JWT verify)

### Phase 4: Auth (3/3) ✅
- [x] Create auth.controller.js (register/login)
- [x] Create routes/auth.routes.js
- [x] Add auth routes to index.js

### Phase 5: Cart Routes & Finalize (3/3) ✅
- [x] Create routes/cart.routes.js
- [x] Add cart routes to index.js
- [x] Test: npm install && npm run dev

### Phase 6: Frontend & Test (0/3)
- [ ] Fix frontend API calls if needed
- [ ] Test full stack
- [ ] Complete! 🎉

**Next:** Update package.json → User: npm install backend → Confirm before Phase 2

