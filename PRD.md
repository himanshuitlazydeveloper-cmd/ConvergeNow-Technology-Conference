# Product Requirements Document: Grid Practice Log (D12-010)

## 1. Product Overview

### 1.1 Vision
Create the most effective interactive learning platform for mastering CSS Grid layouts through deliberate practice, immediate feedback, and measurable progress tracking.

### 1.2 Scope
A web-based educational platform featuring three CSS Grid drills, a completion logging system with database persistence, and an analytics dashboard for progress visualization.

### 1.3 Assumptions
- Users have basic HTML/CSS knowledge
- Neon PostgreSQL database is available
- Modern browser with JavaScript enabled
- Internet connection for database operations

## 2. Functional Requirements

### 2.1 Landing Page (FR-01)
- **FR-01.1**: Hero section with project title, description, and CTA button
- **FR-01.2**: Benefits section highlighting learning advantages
- **FR-01.3**: Responsive navigation with theme toggle

### 2.2 CSS Grid Drills (FR-02)
Three distinct drills, each containing:

| Drill Key | Title | Description |
|-----------|-------|-------------|
| `two-columns` | Two Columns | Classic content-sidebar layout |
| `equal-cards` | Equal Cards | Responsive card grid with auto-fit |
| `full-width-item` | Full Width Item | Featured item spanning full width |

Each drill must include:
- **FR-02.1**: Drill title and description
- **FR-02.2**: Worked CSS code example with syntax highlighting
- **FR-02.3**: Live layout preview rendered with actual CSS
- **FR-02.4**: Copy-to-clipboard functionality for code
- **FR-02.5**: "Mark Drill Complete" button triggering form

### 2.3 Completion Form (FR-03)
- **FR-03.1**: Drill selection dropdown (three options)
- **FR-03.2**: Minutes spent input (1-60, integers only)
- **FR-03.3**: Client-side validation with inline error messages
- **FR-03.4**: Server-side validation matching client rules
- **FR-03.5**: Loading state during submission
- **FR-03.6**: Success toast: "Drill completion saved."
- **FR-03.7**: Error toast with specific validation message
- **FR-03.8**: Form reset on successful submission

### 2.4 Database Operations (FR-04)
- **FR-04.1**: Insert completion record with drill_key, minutes_spent, created_at
- **FR-04.2**: Enforce CHECK constraints on drill_key and minutes_spent
- **FR-04.3**: Parameterized queries to prevent SQL injection
- **FR-04.4**: Graceful error handling for connection failures

### 2.5 Analytics Dashboard (FR-05)
- **FR-05.1**: Total saved records metric
- **FR-05.2**: Completions by drill (bar chart + table)
- **FR-05.3**: Average time by drill (bar chart + table)
- **FR-05.4**: Completion distribution (pie chart)
- **FR-05.5**: Recent completions table (last 10)
- **FR-05.6**: Empty state when no data exists
- **FR-05.7**: Manual refresh button

### 2.6 Theme System (FR-06)
- **FR-06.1**: Light mode (default)
- **FR-06.2**: Dark mode
- **FR-06.3**: System preference detection
- **FR-06.4**: Persistent storage in localStorage
- **FR-06.5**: Toggle button in header

## 3. Non-Functional Requirements

### 3.1 Performance
- **NFR-01.1**: First Contentful Paint < 1.5s
- **NFR-01.2**: Time to Interactive < 3s
- **NFR-01.3**: API response time < 500ms (p95)

### 3.2 Accessibility
- **NFR-02.1**: WCAG 2.1 AA compliance
- **NFR-02.2**: Semantic HTML structure
- **NFR-02.3**: Keyboard navigation support
- **NFR-02.4**: Focus indicators
- **NFR-02.5**: ARIA labels for interactive elements
- **NFR-02.6**: Color contrast ratios ≥ 4.5:1

### 3.3 Security
- **NFR-03.1**: No database credentials in frontend
- **NFR-03.2**: Server-side validation on all inputs
- **NFR-03.3**: Parameterized queries / ORM usage
- **NFR-03.4**: HTTPS in production
- **NFR-03.5**: Content Security Policy headers

### 3.4 Reliability
- **NFR-04.1**: 99.9% uptime (Vercel SLA)
- **NFR-04.2**: Database connection retry logic
- **NFR-04.3**: Graceful degradation for API failures

### 3.5 Usability
- **NFR-05.1**: Mobile-first responsive design
- **NFR-05.2**: Touch-friendly targets (≥ 44px)
- **NFR-05.3**: Clear visual hierarchy
- **NFR-05.4**: Consistent spacing (8px grid)
- **NFR-05.5**: Smooth animations (≤ 300ms)

## 4. User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| US-01 | Student | View worked CSS Grid examples | Learn correct syntax and patterns |
| US-02 | Student | See live layout previews | Understand visual result of code |
| US-03 | Student | Practice with interactive drills | Build muscle memory for CSS Grid |
| US-04 | Student | Log completion time | Track my learning investment |
| US-05 | Student | See progress dashboard | Stay motivated and measure improvement |
| US-06 | Student | Switch between light/dark mode | Reduce eye strain in different environments |
| US-07 | Student | Access on mobile device | Practice anywhere |
| US-08 | Instructor | Use as teaching material | Demonstrate CSS Grid patterns effectively |

## 5. Acceptance Criteria

### Drill Validation (AC-01)
- ✅ Only accepts: `two-columns`, `equal-cards`, `full-width-item`
- ✅ Rejects all other drill names with clear error

### Minutes Validation (AC-02)
- ✅ Required field
- ✅ Integer only (reject decimals)
- ✅ Minimum 1, Maximum 60
- ✅ Reject zero, negative, empty, text

### Database Integrity (AC-03)
- ✅ Valid submissions create exactly 1 row
- ✅ Invalid submissions create 0 rows
- ✅ CHECK constraints enforced at database level
- ✅ Created_at auto-generated

### Dashboard Accuracy (AC-04)
- ✅ Total records = COUNT(*)
- ✅ Drill counts = GROUP BY drill_key
- ✅ Average time = AVG(minutes_spent) GROUP BY drill_key
- ✅ Data matches database state after refresh

### UI/UX (AC-05)
- ✅ All navigation links functional
- ✅ Form shows validation errors inline
- ✅ Loading spinner during submission
- ✅ Success/error toasts appear
- ✅ Responsive at 375px, 768px, 1920px
- ✅ Theme toggle works and persists

## 6. Constraints

- **Technology**: Must use Next.js, TypeScript, Tailwind CSS, Prisma, Neon PostgreSQL
- **Timeline**: Single development cycle
- **Budget**: Free tier services only (Vercel, Neon)
- **Team**: 1 developer, 1 tester, 1 deployer

## 7. Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Neon DB connection failure | Medium | High | Graceful error messages, retry logic |
| Vercel deployment issues | Low | High | Test build locally first |
| Browser compatibility | Low | Medium | Test on Chrome, Firefox, Safari |
| Test flakiness | Medium | Medium | Deterministic test data, proper mocking |

## 8. Success Metrics

- All 32 test cases PASS
- Build completes without errors
- Lint and type-check pass
- Vercel deployment successful
- Manual QA confirms all user stories