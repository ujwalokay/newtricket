# Tech Fresh Event Registration System - Design Guidelines

## Design Approach

**Selected Approach:** Design System-Based (Material Design principles)
**Rationale:** Event registration systems prioritize clarity, efficient form completion, and professional credibility. Material Design provides excellent form patterns, clear visual hierarchy, and familiar interaction models that reduce cognitive load during registration.

## Core Design Principles

1. **Progressive Disclosure:** Guide users through multi-step processes without overwhelming
2. **Trust & Credibility:** Professional aesthetic reinforces event legitimacy
3. **Mobile-First Forms:** Optimized for on-the-go registration
4. **Clear Status Communication:** Visual feedback for form validation and ticket generation

---

## Typography System

**Primary Font:** Inter (Google Fonts)
**Secondary Font:** Poppins (headings and emphasis)

**Hierarchy:**
- Hero Headings: Poppins, 48px (font-bold)
- Page Titles: Poppins, 32px (font-semibold)
- Section Headers: Inter, 24px (font-semibold)
- Body Text: Inter, 16px (font-normal)
- Form Labels: Inter, 14px (font-medium)
- Helper Text: Inter, 14px (font-normal)
- Captions: Inter, 12px (font-normal)

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistency
- Component padding: p-4, p-6, p-8
- Section spacing: space-y-6, space-y-8
- Grid gaps: gap-4, gap-6
- Button padding: px-6 py-3, px-8 py-4

**Container Widths:**
- Forms: max-w-md (centered)
- Content pages: max-w-4xl
- Dashboard: max-w-6xl
- Full-width sections: w-full with inner max-w-7xl

**Grid System:**
- Single column for forms and auth pages
- 2-column split for profile settings (navigation + content)
- Responsive breakpoints: sm, md, lg, xl

---

## Component Library

### Authentication Pages (Login/Signup)

**Layout:**
- Centered card design with max-w-md
- Logo/event branding at top (mb-8)
- Form fields with generous spacing (space-y-4)
- Primary CTA button (full width)
- Secondary actions (text links, text-sm)
- Divider with "OR" text for alternative auth methods
- Footer with event details/support link

**Form Fields:**
- Floating labels or top-aligned labels (14px, font-medium)
- Input height: h-12
- Border radius: rounded-lg
- Focus state with ring treatment (ring-2)
- Error states with helper text below field
- Password visibility toggle icon

### Event Registration Form

**Layout:**
- Multi-section form with visual progress indicator (stepper/progress bar at top)
- Section groupings with clear headers (mb-6)
- Form fields: space-y-4 within sections
- Sticky footer with navigation buttons (Back/Next/Submit)

**Form Components:**
- Text inputs (name, email, phone)
- Dropdowns (college/organization, attendee type)
- Radio buttons for selection (event tier/category)
- Checkboxes for terms & conditions
- File upload for ID/proof (if required)
- Real-time validation with inline error messages

**Progress Indicator:**
- Horizontal stepper: "Details → Registration → Confirmation"
- Current step highlighted, completed steps checked
- Position: fixed at top or within form header

### Downloadable Ticket Page

**Layout:**
- Centered ticket card (max-w-2xl)
- Ticket preview area with QR code and event details
- Download button (prominent, px-8 py-4)
- Share options (email, social)
- Event information sidebar or bottom section
- "Add to Calendar" functionality

**Ticket Card Design:**
- Bordered card with subtle shadow (shadow-lg)
- Header with "Tech Fresh" branding
- Attendee details section
- QR code (centered or right-aligned)
- Event date, time, venue prominently displayed
- Unique ticket ID
- Rounded corners (rounded-xl)
- Print-friendly layout

### Profile/Settings Page

**Layout:**
- 2-column layout (sidebar navigation + content area) on desktop
- Single column on mobile with tab navigation
- Sidebar: max-w-xs with navigation links
- Content area: max-w-2xl with p-8

**Navigation Sections:**
- Profile Information
- Change Password
- My Tickets
- Account Settings

**Change Password Section:**
- Form with current password field
- New password field with strength indicator
- Confirm password field
- Requirements checklist (8+ characters, uppercase, number, special char)
- Save button (disabled until valid)
- Success/error toast notifications

**Profile Information:**
- Avatar upload area (circular, 96px diameter)
- Editable fields in card layout
- Save/Cancel buttons (sticky or at bottom)

### Dashboard

**Layout:**
- Welcome banner with user name and event countdown
- Quick stats cards (2-3 columns: Registered Events, Upcoming, Past)
- Registered events list (card grid or list view)
- Recent activity section

**Event Cards:**
- Thumbnail image (if applicable)
- Event name and date (font-semibold)
- Status badge (Registered, Pending, Completed)
- View Ticket button
- Card size: flexible with min-h-48

---

## Navigation

**Header:**
- Fixed position on scroll
- Logo left, navigation center, profile/logout right
- Height: h-16
- Links with hover underline effect
- Mobile: Hamburger menu

**Footer:**
- 3-column layout: About Tech Fresh, Quick Links, Contact
- Social media icons
- Copyright notice
- Height: auto with py-12

---

## Interactive Elements

**Buttons:**
- Primary: px-6 py-3, rounded-lg, font-medium
- Secondary: px-6 py-3, rounded-lg, border-2
- Text buttons: underline-offset-4
- Icon buttons: p-2, rounded-full
- Disabled state: opacity-50, cursor-not-allowed

**Cards:**
- Border radius: rounded-lg or rounded-xl
- Padding: p-6 or p-8
- Shadow: shadow-sm (default), shadow-lg (elevated)
- Hover state: subtle shadow increase

**Form Elements:**
- Input fields: h-12, rounded-lg, px-4
- Textareas: min-h-32, p-4
- Select dropdowns: h-12, chevron icon right
- Checkboxes/Radio: Custom styled, 20px size
- Focus rings: ring-2, ring-offset-2

**Loading States:**
- Spinner for async operations
- Skeleton screens for page loads
- Progress bar for multi-step forms
- Button loading state with spinner

**Feedback Elements:**
- Toast notifications (top-right, slide-in)
- Inline validation messages
- Success/error banners
- Modal dialogs for confirmations

---

## Accessibility

- All form inputs have associated labels
- Error messages linked via aria-describedby
- Focus indicators clearly visible (ring-2)
- Keyboard navigation for all interactive elements
- ARIA labels for icon-only buttons
- Sufficient contrast ratios (minimum AA)
- Alt text for event images/logos

---

## Responsive Behavior

**Mobile (< 768px):**
- Single column layouts
- Full-width buttons
- Collapsible navigation
- Stacked form fields
- Bottom sheet for actions

**Tablet (768px - 1024px):**
- 2-column grids where appropriate
- Sidebar navigation visible
- Optimized touch targets (min 44px)

**Desktop (> 1024px):**
- Multi-column layouts
- Hover states active
- Expanded navigation
- Side-by-side form sections

---

## Images

**Hero Section (Login/Signup pages):**
- Background: Abstract tech-themed gradient or geometric pattern (optional decorative element, not dominant)
- Position: Top section, subtle, doesn't interfere with form readability

**Event Branding:**
- Tech Fresh logo: Header (h-8 to h-10)
- Favicon included
- Ticket card: Small logo watermark

**No large hero images needed** - This is a utility-focused application prioritizing form completion efficiency.