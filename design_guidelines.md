# Personal Productivity Platform - Design Guidelines

## Design Approach

**Selected Approach:** Design System (Material Design) with productivity app refinements

**Justification:** This is a utility-focused productivity application where efficiency, clarity, and data-dense interfaces are paramount. Drawing inspiration from Linear's clean information architecture and Material Design's structured component system.

**Key Design Principles:**
- Information hierarchy above visual flair
- Quick task entry and minimal friction
- Scannable data displays with clear status indicators
- Consistent spacing for cognitive ease

## Typography

**Font System:** Material-UI's Roboto stack
- Page Titles: 32px, Medium weight (Dashboard, Projects)
- Section Headers: 24px, Medium (Project names, filter sections)
- Card Titles/Task Names: 16px, Medium
- Body Text/Descriptions: 14px, Regular
- Metadata/Timestamps: 12px, Regular, reduced opacity
- Action Buttons: 14px, Medium, uppercase

## Layout System

**Spacing Primitives:** Consistent 8px grid system
- Core units: 1 (8px), 2 (16px), 3 (24px), 4 (32px), 6 (48px)
- Component padding: p-2 or p-3
- Section margins: m-4 or m-6
- Card spacing: gap-3 between cards
- Form field spacing: mb-3

**Application Structure:**
- Sidebar: Fixed 240px width on desktop, collapsible drawer on mobile
- Top Header: 64px height, fixed position
- Main Content: Full remaining width with max-width of 1400px, centered
- Content padding: p-4 on mobile, p-6 on desktop

## Component Library

**Navigation - Sidebar:**
- Project list with icons (folder, clipboard icons)
- Active state: Background fill, left border accent (4px)
- Item height: 48px with p-2
- Collapsible project groups with expand/collapse indicators

**Navigation - Top Header:**
- Left: Menu toggle (mobile), breadcrumb navigation
- Center: Global search bar (flexible width, max 600px)
- Right: Notification bell icon, user avatar menu (40px circle)
- Height: 64px with shadow elevation

**Dashboard Cards:**
- Project cards in responsive grid (1 col mobile, 2 cols tablet, 3 cols desktop)
- Card structure: Title (20px bold), progress bar (8px height), task count metadata, "View" action button
- Card padding: p-4, rounded corners (8px), elevation shadow
- Progress bar: Full width, segmented by task status

**Task List:**
- Compact density: 56px row height
- Left: Checkbox (24px), priority indicator dot (8px circle)
- Center: Task name (flex-grow), due date chip
- Right: Edit icon, delete icon (both 20px, minimal)
- Hover state: Background fill, action buttons appear
- Overdue tasks: Warning indicator, date highlighted

**Task Creation Form:**
- Modal dialog (600px max-width)
- Vertical form layout with mb-3 spacing
- Input fields: Standard Material TextField, 56px height
- Priority dropdown, date picker, project selector
- Actions: Right-aligned with mr-2 spacing

**Filter Panel:**
- Horizontal chip filters for status (All, Active, Completed)
- Dropdown for priority filtering
- Date range picker for due dates
- Clear filters button at end
- Total height: 80px, sticky below header

**Status Indicators:**
- Task status: Checkbox (unchecked/checked states)
- Priority: Color-coded dots (8px) - High, Medium, Low
- Due dates: Chip badges with date, warning icon if overdue
- Project progress: Horizontal bar with percentage label

**Empty States:**
- Centered layout with icon (64px), heading, description text
- "Create first project/task" CTA button
- Maximum width: 400px

**Data Displays:**
- Task counts: Numerical badges (16px circle, 12px text)
- Timestamps: "2 hours ago" format, muted
- Progress percentages: Inside or adjacent to progress bars

## Interactions & Behaviors

**Micro-interactions (minimal):**
- Checkbox completion: Simple check animation (200ms)
- Task row hover: Smooth background transition (150ms)
- Button presses: Material ripple effect only
- Modal entry/exit: Fade + scale (250ms)

**No complex animations** - keep interface snappy and responsive

## Responsive Breakpoints

- Mobile: < 768px (single column, drawer navigation)
- Tablet: 768px - 1024px (2 columns, persistent sidebar)
- Desktop: > 1024px (3 columns, full sidebar)

## Accessibility

- Maintain 4.5:1 contrast ratios for all text
- Focus indicators on all interactive elements (2px outline)
- ARIA labels for icon-only buttons
- Keyboard navigation: Tab order follows visual flow, Enter to submit, Escape to close modals
- Screen reader announcements for task completion and creation

**Form Inputs:** All inputs use Material-UI's outlined variant with consistent 56px height, floating labels, and helper text below for errors/guidance.