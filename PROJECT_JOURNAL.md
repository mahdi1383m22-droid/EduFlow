# Smart Language Institute Management System

## Project Journal

---

# Phase 1 – Analysis & Planning ✅

## Completed
- Project idea selected
- Interviews with language institute staff
- User requirements collected
- Presentation prepared
- Prototype demonstrated

---

# Phase 2 – React Setup ✅

## Completed
- React + Vite project created
- React Router configured
- Home page created
- Login page created
- Register page created
- Student Dashboard created
- Teacher Dashboard created
- Secretary Dashboard created
- Manager Dashboard created

---

# Phase 3 – Dashboard Architecture 🔄

## Sprint 1 ✅

### Completed
- Reviewed project structure
- Created `layout` folder
- Created `ui` folder

---

## Sprint 2 ✅

### Completed
- Created `DashboardLayout.jsx`
- Created `Header.jsx`
- Created `Sidebar.jsx`
- Designed reusable dashboard architecture

### Next Step
- Connect `ManagerDashboard` to `DashboardLayout`
- Style Header
- Style Sidebar
- Build dashboard cards

### Debugging
- Fixed component folder structure
- Moved layout components into components/layout
- Corrected import path

## Sprint 3 – Professional Sidebar 🔄

### Goal
Design a scalable sidebar architecture for all user roles.

### Design Decisions
- Role-based navigation
- Expandable menu
- Future support for icons
- Responsive design
- Configurable architecture

### Status
In Progress

### Design Decisions

- Attendance is not a primary manager menu item.
- Teachers are responsible for attendance entry.
- Managers access attendance information through reports.
- Sidebar should be organized with grouped menus to avoid complexity.
- Navigation structure should support future expansion.

### Completed

- Sidebar now reads menu items from a centralized data file.
- Navigation is now data-driven instead of hard-coded.

### Refactor

- DashboardLayout migrated to React Router Outlet.
- Layout prepared for nested routes.