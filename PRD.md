# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Grid Practice Log - Project D12-010

---

## 1. Product Vision
A premium-quality educational website that teaches CSS Grid through interactive exercises and tracks learner progress via a persistent database.

---

## 2. Target Audience
- Web development students learning CSS Grid
- Frontend developers brushing up on Grid layouts
- Coding bootcamp participants
- Self-taught developers

---

## 3. Functional Requirements

### 3.1 Landing Page Sections

#### Section 1: Introduction
- **Heading:** "Master CSS Grid Through Practice"
- **Description:** "Learn CSS Grid through three practical exercises. Explore examples, understand layouts and record your practice progress."
- **Visual:** CSS Grid illustration/animation
- **CTA Button:** "Start Practicing" → scrolls to Section 2
- **Brief intro** to CSS Grid concepts

#### Section 2: CSS Grid Exercises
Three exercise cards displayed in a responsive grid:

**Card 1: Two Columns**
- Drill Key: `two-columns`
- Description: "Learn how to divide a container into two equal columns using CSS Grid."
- Worked Example: `grid-template-columns: repeat(2, 1fr);`
- Live visual demonstration
- "Mark Complete" button → scrolls to form with drill pre-selected

**Card 2: Equal Cards**
- Drill Key: `equal-cards`
- Description: "Learn how to create multiple equally sized cards using CSS Grid."
- Worked Example: `grid-template-columns: repeat(3, 1fr);`
- Live visual demonstration
- "Mark Complete" button → scrolls to form with drill pre-selected

**Card 3: Full Width Item**
- Drill Key: `full-width-item`
- Description: "Learn how to make one grid item occupy the full width of the grid container."
- Worked Example: `grid-column: 1 / -1;`
- Live visual demonstration
- "Mark Complete" button → scrolls to form with drill pre-selected

#### Section 3: Completion Form
- **Heading:** "Record Your Practice Progress"
- **Description:** "Completed a CSS Grid exercise? Submit your practice details below."
- **Fields:**
  1. Drill Selection (dropdown): `two-columns`, `equal-cards`, `full-width-item`
  2. Minutes Spent (number input): min=1, max=60, integer only
- **CTA:** "Mark drill complete"
- **Validation:** Client-side + Server-side

### 3.2 Form Submission Flow
1. User fills form → clicks "Mark drill complete"
2. Button disabled during submission
3. POST to `/api/completions`
4. Server validates all rules
5. On success: Insert to Neon, return 201, show "Drill completion saved.", reset form
6. On failure: Return 400/500, show error message, no DB insert

### 3.3 Progress Metrics Dashboard
Display real-time metrics from database:
1. **Saved Records:** `SELECT COUNT(*) FROM grid_completions`
2. **Completions by Drill:** `SELECT drill_key, COUNT(*) FROM grid_completions GROUP BY drill_key`
3. **Average Time by Drill:** `SELECT drill_key, AVG(minutes_spent) FROM grid_completions GROUP BY drill_key`
- Refresh after successful submission
- Handle empty database gracefully

---

## 4. Non-Functional Requirements

### 4.1 Design
- Modern educational SaaS aesthetic
- Clean, minimal interface
- Professional typography (system fonts or Google Fonts)
- Attractive CSS Grid demonstrations
- Proper spacing/alignment (8px grid system)
- Rounded cards (12-16px radius)
- Subtle shadows (layered elevation)
- Smooth hover effects (200-300ms transitions)
- Responsive navigation
- Mobile-first layout

### 4.2 Performance
- Page load < 3s on 3G
- First Contentful Paint < 1.5s
- Smooth 60fps animations
- Optimized images/assets

### 4.3 Accessibility
- WCAG 2.1 AA compliance
- Semantic HTML
- Keyboard navigation
- Focus indicators
- Color contrast ratios
- Screen reader support
- Reduced motion support

### 4.4 Security
- No database credentials in frontend
- Parameterized SQL queries
- Server-side validation
- HTTPS only in production
- CSP headers

### 4.5 Browser Support
- Chrome 100+, Firefox 100+, Safari 15+, Edge 100+

---

## 5. Database Schema

```sql
CREATE TABLE IF NOT EXISTS grid_completions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    drill_key TEXT NOT NULL,
    minutes_spent INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT valid_drill_key CHECK (
        drill_key IN (
            'two-columns',
            'equal-cards',
            'full-width-item'
        )
    ),
    CONSTRAINT valid_minutes CHECK (
        minutes_spent BETWEEN 1 AND 60
    )
);
```

---

## 6. API Endpoints

### POST `/api/completions`
**Request Body:**
```json
{
  "drill_key": "two-columns",
  "minutes_spent": 12
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Drill completion saved."
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Validation error message"
}
```

### GET `/api/metrics`
**Success Response (200):**
```json
{
  "totalRecords": 42,
  "completionsByDrill": [
    {"drill_key": "two-columns", "count": 15},
    {"drill_key": "equal-cards", "count": 18},
    {"drill_key": "full-width-item", "count": 9}
  ],
  "averageTimeByDrill": [
    {"drill_key": "two-columns", "avg_minutes": 12.5},
    {"drill_key": "equal-cards", "avg_minutes": 18.3},
    {"drill_key": "full-width-item", "avg_minutes": 8.7}
  ]
}
```

---

## 7. Validation Rules

### Server-Side (Mandatory)
1. `drill_key` must be exactly one of: `two-columns`, `equal-cards`, `full-width-item`
2. `minutes_spent` must be an integer
3. `minutes_spent` must be between 1 and 60 (inclusive)
4. Both fields required (not null, not empty)
5. Reject invalid data before DB insertion
6. Return appropriate HTTP status codes

### Client-Side (UX Enhancement)
- Real-time validation feedback
- Disable submit during request
- Prevent double submission
- Scroll to form on exercise card click

---

## 8. Acceptance Criteria

| ID | Scenario | Expected Result |
|----|----------|-----------------|
| AC-01 | Valid submission (two-columns, 12) | Success message, DB record, metrics update |
| AC-02 | Invalid minutes (0) | Validation error, no DB insert |
| AC-03 | Empty drill selection | Validation error |
| AC-04 | Empty minutes field | Validation error |
| AC-05 | Minutes > 60 | Validation error |
| AC-06 | Decimal minutes (12.5) | Validation error |
| AC-07 | Negative minutes | Validation error |
| AC-08 | Invalid drill key | Validation error |
| AC-09 | DB connection failure | Graceful error message |
| AC-10 | Double-click submit | Single request only |
| AC-11 | Mobile viewport | Responsive layout works |
| AC-12 | All three exercises selectable | Each pre-selects correct drill |

---

## 9. Out of Scope
- User authentication/accounts
- Exercise completion history per user
- Export functionality
- Social features
- Multi-language support
- Dark/light theme toggle (optional future enhancement)