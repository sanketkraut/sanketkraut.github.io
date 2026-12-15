# Project: Optimisation of sanketkraut.github.io

Act as a senior frontend engineer and website performance specialist.

I want you to optimise my existing GitHub Pages website:

Repository: sanketkraut.github.io

This project contains three existing pages:
1. Professional portfolio homepage.
2. MERN/MEAN interview preparation guide (20 days).
3. Lead/Principal interview preparation guide (65 days).

I want to improve the website's performance, maintainability, accessibility, navigation and user experience.

Additionally, I want to introduce a simple PIN-protected entry point for accessing the two interview preparation guides.

This is an engineering optimisation project, NOT a redesign or content development project.

# 1. MOST IMPORTANT PROJECT REQUIREMENTS

Follow these rules throughout implementation:

- Preserve the existing website's visual identity.
- Preserve existing typography, colours, spacing and overall layout.
- Preserve all existing portfolio content.
- Preserve all existing interview preparation content.
- Keep the MERN/MEAN preparation plan exactly 20 days.
- Keep the Lead/Principal preparation plan exactly 65 days.
- Do not introduce new chapters, topics, days or questions.
- Do not rewrite existing interview answers or technical explanations.
- Do not remove existing code examples.
- Do not unnecessarily rename existing files.
- Preserve existing public URLs wherever possible.
- Do not migrate the project to React, Vue, Angular or another framework.
- Do not introduce unnecessary dependencies.
- Do not introduce a backend or database.
- Do not introduce Pandoc or Markdown conversion.
- Do not introduce a mandatory build pipeline.
- Continue using GitHub Pages.

Existing content and functionality must take priority over architectural improvements.

# 2. TECHNOLOGY STACK

Use the following technology stack:

| Requirement | Technology |
|---|---|
| Frontend | HTML5 |
| Styling | CSS3 |
| Interactivity | Vanilla JavaScript |
| Browser storage | localStorage and sessionStorage |
| Hosting | GitHub Pages |
| Version control | Git and GitHub |
| Search | Lightweight client-side JavaScript |
| Testing | HTML validation and Lighthouse |

Do not introduce:
- React.
- Vue.
- Angular.
- Node.js build processes.
- Webpack.
- Vite.
- Pandoc.
- Markdown-to-HTML generation.
- Backend APIs.
- Databases.
- User account systems.

Keep the project lightweight.

# 3. WEBSITE ARCHITECTURE

The website should have four logical sections.

A. Public Portfolio
B. PIN Entry Screen
C. Study Resources Landing Page
D. Existing Interview Preparation Guides

## A. Public Portfolio

The portfolio must remain publicly accessible to everyone.

Preserve all existing sections, including:
- Professional introduction.
- Work experience.
- Technical skills.
- Projects.
- Contact information.
- Professional links.

Optimise the portfolio without changing its existing design.

Important visibility requirement:

The interview preparation guides must not appear in:
- Main navigation.
- Homepage content.
- Project listings.
- Normal footer link lists.

Do not display direct links to the preparation guides anywhere in the public portfolio.

## B. Hidden Study Resources Entry Point

Add a discreet lock icon in the portfolio footer.

Requirements:
- Keep it visually subtle.
- Do not add a prominent Study Guides menu.
- Clicking the icon opens the PIN entry screen.
- Provide an accessible label and keyboard support.
- Preserve the existing footer design.

## C. PIN Entry Screen

Implement a simple client-side PIN gate.

Expected behaviour:

1. Visitor clicks the hidden footer icon.
2. PIN entry screen opens.
3. Visitor enters the PIN.
4. JavaScript validates the entered PIN.
5. If correct, redirect to the Study Resources landing page.
6. If incorrect, display a friendly error message.

Requirements:
- Password-style input field.
- Continue button.
- Incorrect PIN feedback.
- Keyboard accessibility.
- Mobile-friendly layout.
- Return-to-portfolio link.

Access persistence:
- Use sessionStorage to remember successful access.
- Keep access available during the current browser session.
- Require PIN entry again in a new browser session.
- Include a logout option.

Security limitations:

This is only a casual access restriction mechanism.

The PIN and verification logic are client-side and can be inspected or bypassed.

The original guide HTML files remain publicly accessible to anyone who knows their URLs.

Do not claim that this provides genuine security or confidentiality.

Do not store a real PIN in plain text in visible page content or documentation. Provide a clearly marked configuration location and explain the limitations of client-side verification.

Do not add a backend or authentication service.

## D. Study Resources Landing Page

After successful PIN verification, display a separate landing page.

It should contain:

1. MERN/MEAN Interview Preparation
   - Duration: 20 Days.
   - Link to the existing guide.

2. Lead/Principal Interview Preparation
   - Duration: 65 Days.
   - Link to the existing guide.

Requirements:
- Simple professional layout.
- Consistent with the existing website design.
- Responsive on mobile and desktop.
- Logout button.
- Return-to-portfolio link.
- No new preparation content.

Protect the landing page navigation with the session check, while clearly documenting that direct access to the original HTML files is not protected.

# 4. PORTFOLIO OPTIMISATION

Preserve the current design and improve the underlying implementation.

HTML:
- Use semantic HTML5.
- Improve heading hierarchy.
- Add appropriate landmarks.
- Add meaningful image alt text.
- Improve link accessibility.
- Fix invalid HTML where found.

CSS:
- Identify duplicated styles.
- Extract shared styles where beneficial.
- Remove unused styles only after verifying they are unnecessary.
- Preserve existing colours and typography.
- Improve responsive behaviour.
- Prevent layout shifts.

JavaScript:
- Remove unnecessary code.
- Organise reusable functionality.
- Avoid unnecessary global variables.
- Use event delegation where useful.
- Avoid blocking rendering.
- Handle errors gracefully.

Performance:
- Optimise images.
- Add lazy loading to appropriate images.
- Optimise font loading.
- Reduce unnecessary external dependencies.
- Avoid unnecessary network requests.

SEO:
- Unique title and description.
- Canonical URL.
- Open Graph metadata.
- Social sharing metadata.
- Appropriate structured data.
- XML sitemap.
- robots.txt.

# 5. MERN/MEAN GUIDE OPTIMISATION

Preserve the complete existing 20-day preparation plan.

Do not add or remove any topics.

Improve the existing reader experience.

Features:

A. Navigation
- Improve navigation across all existing days.
- Provide clear chapter navigation.
- Add previous/next navigation where appropriate.
- Maintain the existing preparation sequence.

B. Search
- Search across all existing guide content.
- Search headings, questions, answers and code examples.
- Display matching results.
- Highlight matching text.
- Navigate to the relevant content.
- Provide an empty-results message.
- Support keyboard navigation.

C. Bookmarks
- Bookmark existing questions and topics.
- Remove bookmarks.
- Display saved bookmarks.
- Persist bookmarks using localStorage.
- Restore bookmarks after refresh.

D. Reading Progress
- Track completion of existing days.
- Display completed and remaining days.
- Show overall percentage.
- Persist progress using localStorage.
- Allow users to revisit completed days.

E. Code Copy
- Add copy buttons to existing code snippets.
- Preserve original formatting.
- Display success or failure feedback.

F. Theme
- Add dark and light modes.
- Provide a visible toggle.
- Persist user preference.
- Respect system preferences when no preference is saved.

G. Responsive Design
- Improve mobile navigation.
- Maintain readability.
- Prevent horizontal overflow.
- Preserve the existing design.

# 6. LEAD/PRINCIPAL GUIDE OPTIMISATION

Preserve the complete existing 65-day preparation plan.

Apply the same shared functionality used in the MERN/MEAN guide.

Features:
- Improved navigation.
- Search across the entire guide.
- Search result highlighting.
- Question and topic bookmarks.
- Reading progress.
- Previous/next navigation.
- Code copy functionality.
- Dark/light mode.
- Responsive layouts.
- Print-friendly styles.

Do not modify the existing preparation sequence.

Do not add new chapters or questions.

# 7. SHARED JAVASCRIPT FUNCTIONALITY

Reuse common functionality across the two guides.

Suggested structure, subject to existing repository inspection:

assets/
  css/
    common.css
    portfolio.css
    guide.css
    responsive.css

  js/
    common.js
    search.js
    bookmarks.js
    progress.js
    theme.js
    code-copy.js
    access-control.js

Do not reorganise the repository unnecessarily.

Keep page-specific functionality separate.

Avoid duplicating search, bookmark and progress implementations.

Ensure missing page-specific elements do not cause JavaScript errors.

# 8. RESPONSIVE DESIGN AND ACCESSIBILITY

Test all four logical sections.

Requirements:
- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Accessible buttons and links.
- Appropriate ARIA attributes.
- Sufficient colour contrast.
- Meaningful image alt text.
- Proper heading hierarchy.
- Responsive layouts.
- No horizontal overflow.

Test at:
- 375px mobile.
- 390px mobile.
- 768px tablet.
- 1366px desktop.

Do not introduce a visual redesign.

# 9. SEO OPTIMISATION

For the public portfolio:
- Unique title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Social sharing metadata.
- Appropriate structured data.
- XML sitemap.
- robots.txt.

For the study guides:
- Avoid public portfolio links.
- Add noindex metadata if appropriate.
- Do not confuse search engine visibility restrictions with access security.

Preserve the original guide URLs wherever possible.

# 10. PERFORMANCE TARGETS

Before modifying anything, record Lighthouse baseline measurements.

Run Lighthouse on all existing pages.

Measure:
- Performance.
- Accessibility.
- Best Practices.
- SEO.
- First Contentful Paint.
- Largest Contentful Paint.
- Total Blocking Time.
- Cumulative Layout Shift.

Target:

| Category | Target |
|---|---:|
| Performance | 95+ |
| Accessibility | 95+ |
| Best Practices | 95+ |
| SEO | 95+ |

Measure mobile and desktop.

These are targets, not guarantees.

Do not sacrifice existing functionality or visual identity just to achieve a particular score.

# 11. TESTING REQUIREMENTS

Portfolio:
- Public access works.
- Existing sections remain intact.
- Existing links work.
- Responsive design works.
- No console errors.

PIN gate:
- Footer icon opens PIN screen.
- Correct PIN grants access to landing page.
- Incorrect PIN displays an error.
- Session access persists during the session.
- New session requires PIN again.
- Logout clears the session.
- Direct guide URLs remain understood to be publicly accessible.

Study Resources:
- Both guides appear.
- Correct durations are displayed.
- Guide links work.
- Return navigation works.

MERN/MEAN:
- All 20 days remain intact.
- Search works.
- Bookmarks persist.
- Reading progress persists.
- Theme works.
- Code copy works.

Lead/Principal:
- All 65 days remain intact.
- Search works.
- Bookmarks persist.
- Reading progress persists.
- Theme works.
- Code copy works.

General:
- No broken internal links.
- No missing assets.
- No invalid HTML.
- No JavaScript errors.
- No mobile overflow.
- No unexpected design changes.

# 12. DEPLOYMENT

Continue using the existing GitHub Pages configuration.

No mandatory GitHub Actions pipeline.

No build pipeline.

No Pandoc.

No Node.js build process.

Deploy through the existing GitHub Pages mechanism.

Optional automated validation can be considered separately, but do not introduce it as a project dependency.

# 13. IMPLEMENTATION PHASES

Implement incrementally in this order.

Phase 1: Repository audit.
Phase 2: Lighthouse baseline.
Phase 3: Portfolio optimisation.
Phase 4: Hidden footer entry point.
Phase 5: PIN entry screen.
Phase 6: Study Resources landing page.
Phase 7: MERN/MEAN guide optimisation.
Phase 8: Lead/Principal guide optimisation.
Phase 9: Shared search, bookmarks, progress and theme.
Phase 10: Responsive and accessibility improvements.
Phase 11: SEO optimisation.
Phase 12: Regression testing.
Phase 13: GitHub Pages deployment.

After each phase, report:
- Files changed.
- Features implemented.
- Tests performed.
- Results.
- Remaining issues.
- Decisions requiring approval.

Do not proceed with destructive changes without approval.

# 14. IMPORTANT CONTENT PRESERVATION CHECK

Before and after implementation, verify:

MERN/MEAN:
- Exactly 20 existing days.
- No missing questions.
- No modified answers.
- No missing code examples.

Lead/Principal:
- Exactly 65 existing days.
- No missing topics.
- No modified explanations.
- No missing code examples.

Portfolio:
- All original sections remain.
- Existing links remain functional.
- Original visual identity remains.

If any existing content is missing, restore it before proceeding.

# 15. FIRST EXECUTION INSTRUCTION

IMPORTANT: DO NOT START IMPLEMENTING IMMEDIATELY.

First perform a complete repository audit.

Do not modify, delete, rename or create any files during the initial audit.

Inspect the complete repository and report:

1. Existing folder structure.
2. All three HTML pages.
3. Existing CSS and JavaScript dependencies.
4. Existing page functionality.
5. Current public URLs.
6. Existing interview guide content structure.
7. Existing GitHub Pages deployment configuration.
8. Duplicated code.
9. Performance issues.
10. Accessibility issues.
11. SEO issues.
12. Recommended implementation steps.
13. Proposed files that need modification.
14. Risks of breaking existing functionality.

Also explain how the PIN gate will work and clearly document its security limitations.

After completing the audit, wait for my approval before modifying any files.

# FINAL PROJECT DIRECTION

The final website should have:

- A professional public portfolio.
- A discreet footer lock icon.
- A simple PIN entry experience.
- A separate Study Resources landing page.
- The existing MERN/MEAN 20-day guide.
- The existing Lead/Principal 65-day guide.
- Improved search and navigation.
- Bookmarks and reading progress.
- Dark/light theme.
- Improved mobile experience.
- Better performance and SEO.

Keep everything lightweight.

Preserve the existing design.

Preserve all existing content.

Do not introduce unnecessary complexity.

Start with the repository audit only.