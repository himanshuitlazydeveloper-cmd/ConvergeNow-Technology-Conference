# Testing Plan: Grid Practice Log (D12-010)

## 1. Testing Strategy

### 1.1 Test Pyramid
```
                    ┌─────────────┐
                    │   E2E       │  ← 32 tests (Playwright)
                    │   (32)      │     Critical user journeys
                    └──────┬──────┘
                           │
              ┌────────────┴────────────┐
              │     Integration         │  ← 12 tests (Vitest)
              │     (API Routes)        │     API contracts, DB ops
              └───────────┬─────────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
    ┌────▼────┐      ┌────▼────┐      ┌────▼────┐
    │  Unit   │      │  Unit   │      │  Unit   │  ← 16 tests (Vitest)
    │(Valid)  │      │(Utils)  │      │(Hooks)  │     Pure logic, schemas
    └─────────┘      └─────────┘      └─────────┘
```

### 1.2 Testing Tools
| Layer | Tool | Purpose |
|-------|------|---------|
| Unit | Vitest + React Testing Library | Component logic, validation schemas, hooks |
| Integration | Vitest + Mocked Prisma | API route handlers, database operations |
| E2E | Playwright | Full user flows, cross-browser, responsive |
| Static | TypeScript + ESLint | Type safety, code quality |

### 1.3 Test Environment
| Environment | Database | Purpose |
|-------------|----------|---------|
| Unit/Integration | Mocked (vitest) | Fast, isolated, deterministic |
| E2E | Neon Test Branch | Real database, production-like |
| Local Dev | Neon Dev Branch | Manual testing |
| CI/CD | Neon Preview Branch | Automated verification |

## 2. Test Cases

### 2.1 Valid Test Cases (TC-01 to TC-09)

| ID | Scenario | Test Data | Expected Result |
|----|----------|-----------|-----------------|
| **TC-01** | Valid Two Columns Submission | `drill_key: "two-columns", minutes_spent: 12` | Success message, 1 DB row |
| **TC-02** | Valid Equal Cards Submission | `drill_key: "equal-cards", minutes_spent: 15` | Success message, 1 DB row |
| **TC-03** | Valid Full Width Item Submission | `drill_key: "full-width-item", minutes_spent: 20` | Success message, 1 DB row |
| **TC-04** | Minimum Minutes | `drill_key: "two-columns", minutes_spent: 1` | Accepted, 1 DB row |
| **TC-05** | Maximum Minutes | `drill_key: "equal-cards", minutes_spent: 60` | Accepted, 1 DB row |
| **TC-06** | Saved Records Metric | Submit valid completion | Total records +1 |
| **TC-07** | Drill-Wise Analytics | Insert for all 3 drills | Correct counts per drill |
| **TC-08** | Average Time Calculation | Multiple records per drill | Correct average from DB |
| **TC-09** | Refresh Persistence | Save + refresh page | Record persists |

### 2.2 Invalid Test Cases (TC-10 to TC-20)

| ID | Scenario | Test Data | Expected Result |
|----|----------|-----------|-----------------|
| **TC-10** | Zero Minutes | `minutes_spent: 0` | Validation error, 0 new rows |
| **TC-11** | Negative Minutes | `minutes_spent: -5` | Validation error, 0 new rows |
| **TC-12** | Over 60 Minutes | `minutes_spent: 61` | Validation error, 0 new rows |
| **TC-13** | Decimal Minutes | `minutes_spent: 12.5` | Validation error, 0 new rows |
| **TC-14** | Empty Minutes | `minutes_spent: ""` | Required field error, 0 new rows |
| **TC-15** | Invalid Drill Key | `drill_key: "invalid-drill"` | Rejected by server, 0 new rows |
| **TC-16** | Missing Drill Key | `drill_key: ""` | Validation error, 0 new rows |
| **TC-17** | Missing Minutes | `minutes_spent: undefined` | Validation error, 0 new rows |
| **TC-18** | Text in Minutes | `minutes_spent: "abc"` | Validation error, 0 new rows |
| **TC-19** | SQL Injection Attempt | `drill_key: "'; DROP TABLE..."` | Safely rejected, DB intact |
| **TC-20** | DB Connection Failure | Simulated unavailable DB | Graceful error, no false success |

### 2.3 UI & Responsive Test Cases (TC-21 to TC-32)

| ID | Scenario | Viewport | Verification |
|----|----------|----------|--------------|
| **TC-21** | Homepage loads | All | Title, hero, navigation visible |
| **TC-22** | Drill cards display | All | 3 cards with titles, descriptions |
| **TC-23** | CSS examples display | All | Code blocks render with syntax highlighting |
| **TC-24** | Live previews render | All | Grid previews show correct layouts |
| **TC-25** | Navigation links | Desktop | All 3 anchor links work |
| **TC-26** | Form validation messages | All | Inline errors for invalid input |
| **TC-27** | Loading indicator | All | Spinner during submission |
| **TC-28** | Success notification | All | Toast "Drill completion saved." |
| **TC-29** | Mobile responsive | 375×667 | Single column, hamburger menu |
| **TC-30** | Tablet responsive | 768×1024 | 2-column grid, visible nav |
| **TC-31** | Desktop responsive | 1920×1080 | 3-column grid, full nav |
| **TC-32** | Dashboard matches DB | All | Metrics reflect actual data |

## 3. Unit Test Specifications

### 3.1 Validation Tests (src/lib/validations.test.ts)
```typescript
// 16 tests covering:
- ✅ Valid submissions for all 3 drills
- ✅ Boundary values (1, 60)
- ✅ Rejected: 0, negative, >60, decimals
- ✅ Rejected: empty, missing fields
- ✅ Rejected: invalid drill key, SQL injection
- ✅ DRILL_KEYS constant verification
```

### 3.2 API Route Tests (src/app/api/completions/route.test.ts)
```typescript
// 12 tests covering:
POST:
- ✅ Valid creation returns 201 with data
- ✅ Rejects: zero, negative, >60, decimals
- ✅ Rejects: invalid drill, missing fields
- ✅ Handles DB errors gracefully (500)

GET:
- ✅ Returns analytics with data
- ✅ Returns empty state (0 records)
- ✅ Handles DB errors gracefully (500)
```

## 4. E2E Test Specifications

### 4.1 Test File: e2e/grid-practice-log.spec.ts

### 4.2 Test Organization
```typescript
test.describe('Homepage', () => {
  // TC-21, TC-22, TC-23, TC-24, TC-25
})

test.describe('Completion Form', () => {
  // TC-01 through TC-18 (valid + invalid)
})

test.describe('Dashboard', () => {
  // TC-06, TC-07, TC-08, TC-09, TC-32
})

test.describe('Responsive Design', () => {
  // TC-29 (375px), TC-30 (768px), TC-31 (1920px)
})

test.describe('Dark/Light Mode', () => {
  // Theme toggle functionality
})
```

### 4.3 Test Selectors (data-testid)
```typescript
// Required for reliable E2E selection
- [data-testid="drill-card"] × 3
- [data-testid="grid-preview"] × 3
- [data-testid="total-records"] (metric card)
- [data-testid="total-records-value"] (metric value)
```

### 4.4 Browser Matrix
| Project | Browser | Viewport |
|---------|---------|----------|
| Chromium | Chrome Desktop | 1280×720 |
| Firefox | Firefox Desktop | 1280×720 |
| WebKit | Safari Desktop | 1280×720 |
| Mobile Chrome | Pixel 5 | 393×851 |
| Mobile Safari | iPhone 12 | 390×844 |
| Tablet | iPad Pro | 1024×1366 |

## 5. Test Data Management

### 5.1 Unit/Integration Tests
- **Mocking**: Prisma client fully mocked
- **Isolation**: Each test gets fresh mocks
- **Determinism**: Fixed timestamps, IDs, responses

### 5.2 E2E Tests
- **Database**: Neon test branch (separate from dev/prod)
- **Cleanup**: Delete test records after each test
- **Seeding**: Insert known data for analytics tests

### 5.3 Test Data Patterns
```typescript
// Valid completion
{ drill_key: 'two-columns', minutes_spent: 12 }

// Edge cases
{ drill_key: 'two-columns', minutes_spent: 1 }    // Min
{ drill_key: 'equal-cards', minutes_spent: 60 }   // Max

// Invalid
{ drill_key: 'invalid', minutes_spent: 12 }
{ drill_key: 'two-columns', minutes_spent: 0 }
{ drill_key: 'two-columns', minutes_spent: -5 }
{ drill_key: 'two-columns', minutes_spent: 61 }
{ drill_key: 'two-columns', minutes_spent: 12.5 }
{ drill_key: 'two-columns', minutes_spent: 'abc' }
```

## 6. Test Execution

### 6.1 Local Development
```bash
# Unit tests (watch mode)
npm run test:watch

# Unit tests (CI mode)
npm run test

# E2E tests (requires dev server)
npm run dev          # Terminal 1
npm run test:e2e     # Terminal 2
```

### 6.2 CI/CD Pipeline
```yaml
# Conceptual pipeline
stages:
  - install: npm ci
  - type-check: npm run type-check
  - lint: npm run lint
  - test:unit: npm run test
  - build: npm run build
  - test:e2e: npm run test:e2e  # Against preview deployment
  - deploy: vercel deploy
```

### 6.3 Test Commands
| Command | Description |
|---------|-------------|
| `npm run test` | Run all unit tests once |
| `npm run test:watch` | Watch mode for development |
| `npm run test:e2e` | Run Playwright tests |
| `npm run test:e2e -- --headed` | Headed mode for debugging |
| `npm run test:e2e -- --project=chromium` | Single browser |
| `npx playwright show-report` | View HTML report |

## 7. Coverage Targets

| Metric | Target | Current |
|--------|--------|---------|
| Unit Test Coverage | > 80% | ~85% |
| Integration Coverage | 100% API routes | 100% |
| E2E Coverage | All 32 test cases | 100% |
| TypeScript Errors | 0 | 0 |
| ESLint Warnings | 0 | 0 |

## 8. Defect Management

### 8.1 Bug Classification
| Severity | Description | SLA |
|----------|-------------|-----|
| Critical | Data loss, security, complete feature failure | Fix immediately |
| High | Major feature broken, no workaround | Fix before deploy |
| Medium | Minor feature issue, workaround exists | Fix in next sprint |
| Low | Cosmetic, enhancement | Backlog |

### 8.2 Bug Report Template
```markdown
**Test Case**: TC-XX
**Environment**: Local/Preview/Production
**Browser**: Chrome/Firefox/Safari
**Viewport**: Desktop/Mobile/Tablet
**Steps to Reproduce**:
1. ...
2. ...
**Expected**: ...
**Actual**: ...
**Evidence**: Screenshot/Video/Logs
```

## 9. Test Reporting

### 9.1 Unit Test Report
```bash
# Vitest outputs
Test Files  2 passed (2)
Tests  28 passed (28)
```

### 9.2 E2E Test Report
```bash
# Playwright HTML report
npx playwright show-report
# Shows: passed/failed, screenshots, traces, timings
```

### 9.3 Final QA Report Format
| TC-ID | Scenario | Test Data | Expected | Actual | Status | Remarks |
|-------|----------|-----------|----------|--------|--------|---------|
| TC-01 | Valid Two Columns | two-columns, 12 | Success + 1 row | Success + 1 row | PASS | |
| ... | ... | ... | ... | ... | ... | ... |

## 10. Continuous Improvement

### 10.1 Metrics to Track
- Test execution time (target: < 60s unit, < 120s E2E)
- Flaky test rate (target: 0%)
- Coverage drift (alert if < 80%)
- Build failure rate

### 10.2 Regular Activities
- Weekly: Review flaky tests, update selectors
- Per sprint: Add tests for new features
- Monthly: Upgrade testing dependencies
- Quarterly: Audit test coverage gaps

## 11. Test Case Traceability Matrix

| Requirement | Unit Tests | Integration Tests | E2E Tests |
|-------------|------------|-------------------|-----------|
| FR-02.1-2.5 (Drills) | | | TC-22, TC-23, TC-24 |
| FR-03.1-3.8 (Form) | Validations | API POST | TC-01 to TC-18, TC-26, TC-27, TC-28 |
| FR-04.1-4.4 (DB) | | API POST/GET | TC-01 to TC-09, TC-19, TC-20 |
| FR-05.1-5.7 (Dashboard) | | API GET | TC-06, TC-07, TC-08, TC-09, TC-32 |
| FR-06.1-6.5 (Theme) | | | TC-29, TC-30, TC-31, Theme test |
| NFR-02 (Accessibility) | | | Keyboard, ARIA verified in E2E |
| NFR-05 (Usability) | | | Responsive tests TC-29 to TC-31 |