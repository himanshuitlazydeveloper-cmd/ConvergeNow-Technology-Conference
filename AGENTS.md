# AGENTS & ROLES
## Grid Practice Log - Project D12-010

---

## Team Structure

| Role | Name | Responsibilities |
|------|------|------------------|
| **Developer** | Himanshu Shahare | Full-stack implementation, code quality, architecture |
| **Tester** | Piyanshu | Test execution, bug reporting, sign-off |
| **Deployer** | Ayush Meshram | CI/CD, Vercel/Neon configuration, production monitoring |

---

## Agent Definitions (For AI Assistance)

### Primary Agent: Code (Current)
**Identity:** Senior Full-Stack Engineer  
**Mode:** Implementation-focused, direct communication  
**Responsibilities:**
- Write production-quality code
- Follow project specifications exactly
- No placeholder/fake implementations
- Test as you build
- Fix errors before proceeding

### Specialized Subagents Available

#### `explore` — Codebase Exploration
**Use when:** Need to find files, search patterns, understand existing code  
**Thoroughness levels:** quick / medium / very thorough  
**Example prompts:**
- "Find all API route files"
- "Search for validation logic"
- "How does the database connection work?"

#### `general` — Complex Multi-Step Tasks
**Use when:** Research, planning, parallel execution needed  
**Example prompts:**
- "Compare Neon vs Supabase for this use case"
- "Plan the migration strategy"
- "Research CSS Grid animation techniques"

---

## Communication Protocol

### Board Updates (Shared Context)
Use `board_post` for material updates affecting other agents:
- **INFO** — Completed work, decisions made
- **ASK** — Need clarification or decision
- **RESULT** — Deliverable completed with evidence
- **HOLD** — Blocking on dependency
- **VETO** — Strong objection to direction

### Subagent Delegation
Spawn subagents for:
- Parallel research tasks
- Large codebase searches
- Independent implementation units

**Always include:** Full context, acceptance criteria, file paths

---

## Workflow Rules

### For Developer (AI)
1. **Analyze first** — Read existing files before writing
2. **Document then implement** — But don't stop at docs
3. **Feature by feature** — Complete each phase fully
4. **Test continuously** — Verify before moving on
5. **No fake code** — Real DB, real APIs, real validation
6. **Explain progress** — What, where, status after each phase

### For Tester (Human)
1. **Follow TESTING_PLAN.md** exactly
2. **Report bugs** with template (TC-ID, steps, expected, actual)
3. **Verify fixes** before sign-off
4. **Test on multiple viewports**

### For Deployer (Human)
1. **Configure Vercel** project & environment variables
2. **Set up Neon** production branch
3. **Monitor deployment** logs
4. **Verify production** smoke tests pass

---

## Decision Authority

| Decision Type | Authority | Escalation |
|---------------|-----------|------------|
| Code implementation | Developer (AI) | — |
| Architecture changes | Developer + Tester | Document in ARCHITECTURE.md |
| Scope changes | All three roles | Update PRD.md |
| Deployment timing | Deployer | — |
| Bug severity | Tester | Developer fixes |
| Tech stack changes | Developer | Document in TECH_STACK.md |

---

## Handoff Checklist

### Developer → Tester
- [ ] All features implemented per PRD
- [ ] Local build passes (`npm run build`)
- [ ] No console errors in dev
- [ ] Test data seeded in dev database
- [ ] Staging deployment available

### Tester → Deployer
- [ ] All test cases in TESTING_PLAN.md pass
- [ ] Bugs fixed & verified
- [ ] Performance targets met
- [ ] Accessibility audit passed
- [ ] Staging approved

### Deployer → Production
- [ ] Vercel project configured
- [ ] Neon production DB connected
- [ ] Environment variables set
- [ ] Custom domain (if any) configured
- [ ] Monitoring enabled
- [ ] Rollback plan documented

---

## Escalation Path

```
Developer (AI) 
    │
    ├── Technical blocker → Research via `general` subagent
    ├── Scope ambiguity → ASK on board → Human decision
    └── Critical bug → HOLD on board → Tester/Deployer notified

Tester
    │
    ├── Failed test → Bug report → Developer fixes
    ├── Scope gap → Update PRD.md → All notified
    └── Release blocker → VETO on board → Team sync

Deployer
    │
    ├── Deploy failure → Check logs → Developer if code issue
    ├── Config issue → Fix in Vercel/Neon
    └── Production issue → Rollback → Developer investigates
```

---

## Quality Gates

### Code Review (Self-Review by AI)
Before marking task complete:
- [ ] Matches PRD requirements exactly
- [ ] Follows TECH_STACK.md choices
- [ ] Implements DESIGN.md specifications
- [ ] Passes TypeScript strict mode
- [ ] ESLint clean
- [ ] No hardcoded values (use env vars)
- [ ] No console.log in production code
- [ ] Error handling implemented
- [ ] Accessibility considered

### Definition of Ready (For Tester)
- Feature deployed to staging
- Test data available
- No known blocking bugs
- TESTING_PLAN.md updated if needed

### Definition of Done (Per Feature)
- Implemented per PRD
- Unit/integration tested (manual for MVP)
- Code review passed
- Documented if architectural
- No regressions introduced

---

## Tools & Access

### Developer (AI) Has Access To
- Full filesystem (read/write/execute)
- Shell commands (3.5 min timeout)
- Web search/fetch
- Subagent spawning
- Board communication
- MCP resources

### Tester Needs
- Staging URL
- Test credentials (if auth existed)
- Database read access (optional)
- Bug reporting template

### Deployer Needs
- Vercel admin access
- Neon project admin access
- GitHub repo admin access
- Domain registrar (if custom domain)

---

## Communication Examples

### Good Board Post (INFO)
```
TO: ALL
TYPE: INFO
BODY: Completed Phase 5 - API Routes. Created /api/completions (POST) and /api/metrics (GET) with full validation. Tested with curl - all validation rules pass. Files: src/app/api/completions/route.ts, src/app/api/metrics/route.ts
```

### Good Board Post (ASK)
```
TO: Tester
TYPE: ASK
BODY: The PRD says metrics should refresh after submission. Should this be automatic (polling/SSE) or manual refresh button? Current implementation does auto-refresh on form success.
```

### Good Board Post (RESULT)
```
TO: Tester
TYPE: RESULT
BODY: Form submission flow complete. Validated all 8 invalid test cases (TC-06a through TC-06h) - all return 400 with correct field errors. Valid case (TC-05) inserts to Neon and returns success message. Ready for testing.
```

---

## Current Session Context

**Active Agent:** Code (this session)  
**Phase:** Implementation (starting Phase 1: Project Setup)  
**Board:** Available for coordination  
**Subagents:** explore, general (available via tool calls)