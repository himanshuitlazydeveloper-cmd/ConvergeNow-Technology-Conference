# TESTING PLAN
## Grid Practice Log - Project D12-010

---

## Testing Strategy

### Test Levels
1. **Unit Tests** — Validation logic, utility functions
2. **Integration Tests** — API routes with database
3. **End-to-End Tests** — Full user flows (manual for MVP)
4. **Visual Regression** — Component rendering (manual)
5. **Accessibility Tests** — WCAG compliance (automated + manual)
6. **Performance Tests** — Lighthouse CI

---

## Test Environment

### Local Development
- **URL:** `http://localhost:3000`
- **Database:** Neon development branch
- **Browser:** Chrome DevTools (device toolbar)

### Staging (Vercel Preview)
- **URL:** `https://grid-practice-log-git-<branch>-<org>.vercel.app`
- **Database:** Neon preview branch (if configured) or shared dev
- **Automated:** GitHub Actions on PR

### Production
- **URL:** `https://grid-practice-log.vercel.app`
- **Database:** Neon production branch
- **Monitoring:** Vercel Analytics

---

## Test Cases

### TC-01: Hero Section
| Step | Action | Expected |
|------|--------|----------|
| 1 | Load page | Hero displays with headline, subtext, illustration |
| 2 | Check "Start Practicing" button | Visible, styled as primary CTA |
| 3 | Click "Start Practicing" | Smooth scroll to Exercises section |
| 4 | Resize to mobile | Layout stacks, text scales via clamp() |
| 5 | Check animation | Grid illustration animates on load |

### TC-02: Exercise Cards
| Step | Action | Expected |
|------|--------|----------|
| 1 | Scroll to Exercises | Three cards in responsive grid |
| 2 | Card 1: Two Columns | Title, description, code, preview, button |
| 3 | Card 2: Equal Cards | Title, description, code, preview, button |
| 4 | Card 3: Full Width Item | Title, description, code, preview, button |
| 5 | Hover card | Lift effect, border color change, glow |
| 6 | Mobile view | Single column stack |
| 7 | Tablet view | 2 columns |
| 8 | Desktop view | 3 columns |

### TC-03: Grid Previews (Visual Verification)
| Exercise | Expected Grid Layout |
|----------|---------------------|
| Two Columns | 1 row × 2 cols, equal width |
| Equal Cards | 2 rows × 3 cols, all equal |
| Full Width Item | Row 1: 1 item spanning 3 cols; Row 2: 3 items |

**Verification:** Inspect element → computed `grid-template-columns` matches worked example

### TC-04: Exercise Card → Form Integration
| Step | Action | Expected |
|------|--------|----------|
| 1 | Click "Mark Complete" on Two Columns | Scroll to form, drill dropdown = "two-columns" |
| 2 | Click "Mark Complete" on Equal Cards | Scroll to form, drill dropdown = "equal-cards" |
| 3 | Click "Mark Complete" on Full Width | Scroll to form, drill dropdown = "full-width-item" |
| 4 | Form focus | First invalid field focused (or dropdown) |

### TC-05: Completion Form - Valid Submission
| Step | Action | Expected |
|------|--------|----------|
| 1 | Select "two-columns", enter "12" | Form valid, button enabled |
| 2 | Click "Mark drill complete" | Button disabled, shows loading |
| 3 | Wait for response | Success toast: "Drill completion saved." |
| 4 | Check form | Reset to defaults |
| 5 | Check metrics | Total +1, two-columns count +1, avg updated |
| 6 | Check database | Record inserted with correct values |

### TC-06: Completion Form - Invalid Submissions

| Test ID | Drill Key | Minutes | Expected Error |
|---------|-----------|---------|----------------|
| TC-06a | (empty) | 10 | "Drill selection is required" |
| TC-06b | two-columns | (empty) | "Minutes spent is required" |
| TC-06c | two-columns | 0 | "Minutes must be between 1 and 60" |
| TC-06d | two-columns | 61 | "Minutes must be between 1 and 60" |
| TC-06e | two-columns | 12.5 | "Minutes must be a whole number" |
| TC-06f | two-columns | -5 | "Minutes must be between 1 and 60" |
| TC-06g | invalid-drill | 10 | "Invalid drill selection" |
| TC-06h | two-columns | "abc" | "Minutes must be a whole number" |

**For each:** No database insert, error toast displayed, form retains input

### TC-07: Server-Side Validation (API Direct)
| Test | Request Body | Expected Status | Expected Response |
|------|--------------|-----------------|-------------------|
| Valid | `{"drill_key":"two-columns","minutes_spent":12}` | 201 | `{success:true,message:"Drill completion saved."}` |
| Missing drill | `{"minutes_spent":10}` | 400 | `{success:false,error:"Drill selection is required"}` |
| Missing minutes | `{"drill_key":"two-columns"}` | 400 | `{success:false,error:"Minutes spent is required"}` |
| Invalid drill | `{"drill_key":"foo","minutes_spent":10}` | 400 | `{success:false,error:"Invalid drill selection"}` |
| Minutes = 0 | `{"drill_key":"two-columns","minutes_spent":0}` | 400 | `{success:false,error:"Minutes must be between 1 and 60"}` |
| Minutes = 61 | `{"drill_key":"two-columns","minutes_spent":61}` | 400 | `{success:false,error:"Minutes must be between 1 and 60"}` |
| Decimal minutes | `{"drill_key":"two-columns","minutes_spent":12.5}` | 400 | `{success:false,error:"Minutes must be a whole number"}` |
| Negative minutes | `{"drill_key":"two-columns","minutes_spent":-5}` | 400 | `{success:false,error:"Minutes must be between 1 and 60"}` |
| String minutes | `{"drill_key":"two-columns","minutes_spent":"abc"}` | 400 | `{success:false,error:"Minutes must be a whole number"}` |

### TC-08: Metrics Dashboard
| Step | Action | Expected |
|------|--------|----------|
| 1 | Load page with empty DB | Shows "No data yet" or zeros |
| 2 | Submit valid completion | Metrics update automatically |
| 3 | Check Total Records | Increments by 1 |
| 4 | Check Completions by Drill | Selected drill count increments |
| 5 | Check Average Time | Recalculates correctly |
| 6 | Submit multiple | Aggregates correctly |
| 7 | Refresh page | Data persists from database |

### TC-09: Database Integration
| Test | Action | Verification |
|------|--------|--------------|
| Insert | Valid form submit | `SELECT * FROM grid_completions` shows record |
| Constraint: drill_key | Try insert 'invalid' via SQL | CHECK constraint rejects |
| Constraint: minutes | Try insert 0 via SQL | CHECK constraint rejects |
| Constraint: NOT NULL | Try insert NULL drill_key | NOT NULL rejects |
| Auto fields | Insert without id/created_at | Auto-generated correctly |
| Index usage | `EXPLAIN SELECT ... GROUP BY drill_key` | Index scan used |

### TC-10: Double Submission Prevention
| Step | Action | Expected |
|------|--------|----------|
| 1 | Fill valid form | Button enabled |
| 2 | Rapidly click submit 5x | Only 1 request sent |
| 3 | Wait for response | Single success toast |
| 4 | Check DB | Only 1 record inserted |

### TC-11: Mobile Responsiveness
| Viewport | Width | Verified |
|----------|-------|----------|
| Mobile S | 320px | [ ] |
| Mobile M | 375px | [ ] |
| Mobile L | 425px | [ ] |
| Tablet | 768px | [ ] |
| Laptop | 1024px | [ ] |
| Desktop | 1440px | [ ] |
| Large | 1920px | [ ] |

**Checkpoints per viewport:**
- [ ] No horizontal scroll
- [ ] Text readable (min 16px)
- [ ] Touch targets ≥ 44×44px
- [ ] Form usable
- [ ] Grid previews visible
- [ ] Metrics readable

### TC-12: Accessibility
| Criterion | Test Method | Pass/Fail |
|-----------|-------------|-----------|
| Skip link | Tab from top | [ ] |
| Heading hierarchy | h1 → h2 → h3 | [ ] |
| Color contrast | DevTools audit | [ ] |
| Focus visible | Tab through page | [ ] |
| Form labels | Click label → focuses input | [ ] |
| Error announced | Submit invalid → screen reader | [ ] |
| Success announced | Submit valid → screen reader | [ ] |
| Reduced motion | OS setting → no animations | [ ] |
| Keyboard only | Complete form without mouse | [ ] |

### TC-13: Performance (Lighthouse)
| Metric | Target | Actual |
|--------|--------|--------|
| Performance | > 90 | [ ] |
| Accessibility | > 95 | [ ] |
| Best Practices | > 90 | [ ] |
| SEO | > 90 | [ ] |
| LCP | < 2.5s | [ ] |
| CLS | < 0.1 | [ ] |
| INP | < 200ms | [ ] |

### TC-14: Error Handling
| Scenario | Trigger | Expected |
|----------|---------|----------|
| DB offline | Stop Neon / wrong URL | Friendly error, no crash |
| Network fail | Disconnect WiFi during submit | Error toast, retry option |
| 500 error | Force server error | Generic error message |
| Slow response | Throttle network | Loading state persists |

### TC-15: Cross-Browser
| Browser | Version | Tested |
|---------|---------|--------|
| Chrome | Latest | [ ] |
| Firefox | Latest | [ ] |
| Safari | Latest | [ ] |
| Edge | Latest | [ ] |

---

## Test Execution Checklist

### Pre-Deployment (Local)
- [ ] All TC-01 through TC-15 pass locally
- [ ] `npm run build` succeeds
- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] Lighthouse scores meet targets

### Staging (Vercel Preview)
- [ ] Deploy preview
- [ ] Run TC-01 through TC-10 on preview URL
- [ ] Verify Neon production branch works
- [ ] Check environment variables set

### Production
- [ ] Deploy to production
- [ ] Smoke test: TC-01, TC-05, TC-08
- [ ] Verify analytics tracking
- [ ] Monitor error rates (Vercel logs)

---

## Bug Reporting Template

```markdown
## Bug Report

**Test Case:** TC-XX
**Environment:** Local / Staging / Production
**Browser:** Chrome 120 / Firefox 121 / Safari 17
**Viewport:** Desktop / Mobile

**Steps to Reproduce:**
1.
2.
3.

**Expected:**
**Actual:**

**Screenshots/Video:**
**Console Errors:**
**Network Request/Response:**
```

---

## Regression Testing

### After Each Change
- Run affected test cases
- Full smoke test before merge

### Before Release
- Full test suite (TC-01 through TC-15)
- Performance baseline comparison

---

## Test Data Management

### Development Database
- Seed with 10-20 test records for metrics testing
- Reset script for clean state

```sql
-- Seed data
INSERT INTO grid_completions (drill_key, minutes_spent) VALUES
('two-columns', 10), ('two-columns', 15), ('two-columns', 12),
('equal-cards', 20), ('equal-cards', 18), ('equal-cards', 22),
('full-width-item', 8), ('full-width-item', 10), ('full-width-item', 7);

-- Reset
TRUNCATE grid_completions RESTART IDENTITY;
```

---

## Sign-Off Criteria

| Role | Criteria | Sign-Off |
|------|----------|----------|
| Developer | All test cases pass, build succeeds | [ ] |
| Tester (Piyanshu) | Independent verification of TC-01 to TC-15 | [ ] |
| Deployer (Ayush) | Production deployment successful, monitoring active | [ ] |

---

## Future Test Automation

### Planned (Post-MVP)
- [ ] Jest + React Testing Library for unit tests
- [ ] Playwright for E2E tests
- [ ] GitHub Actions CI pipeline
- [ ] Visual regression with Chromatic
- [ ] Lighthouse CI in PR checks