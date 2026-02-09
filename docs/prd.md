# CareConnect Healthcare Platform Requirements Document

## 1. Application Overview

### 1.1 Application Name
CareConnect

### 1.2 Application Description
A healthcare-focused web platform that enables users to manage their health information, book appointments, track prescriptions, and access medical records through a beautifully designed interface.

## 2. Core Features

### 2.1 Book Appointments
Users can schedule medical appointments through the platform.

### 2.2 Track Prescriptions
Users can monitor and manage their prescription medications.

### 2.3 Access Records
Users can view and access their medical records.

### 2.4 Login System
Provide login options for three user roles:
- Admin
- Doctor
- Patient

### 2.5 Theme Mode
Support three theme modes:
- Dark Mode
- Light Mode
- System Default (automatically follows user's system preference)

### 2.6 Home Page Features
The home page must display all core features including:
- Book Appointments functionality
- Track Prescriptions functionality
- Access Records functionality
- Login System access
- Theme Mode toggle

## 3. Design Requirements

### 3.1 Typography
- Primary Font: IBM Plex Serif — professional yet warm, trustworthy aesthetic
- Secondary Font (UI elements): Fira Sans — clean and distinctive, excellent readability for forms and dashboards

### 3.2 Color Scheme

#### Light Mode
- Primary Color: Deep teal (#006d77) — evokes trust and calm
- Accent Color: Coral (#ff6b6b) — energizing highlight for buttons and alerts
- Background: Soft gradient (linear-gradient(135deg, #edf6f9, #ffffff)) — airy and clinical
- Text Color: #073b4c

#### Dark Mode
- Primary Color: Light teal (#4db8c4)
- Accent Color: Coral (#ff6b6b)
- Background: Dark gradient (linear-gradient(135deg, #0a1929, #1a2332))
- Text Color: #e0f4f7

### 3.3 Visual Elements
- Layered gradient backgrounds with geometric hexagon patterns
- One background image
- Video transitions
- Subtle parallax effect on scroll for depth
- Avoid generic purple gradients and common fonts

### 3.4 Motion & Interactions
- Page Load: Staggered fade-in of sections (hero → cards → footer) using framer-motion
- Micro-interactions: Buttons pulse slightly on hover, form inputs slide underline on focus
- Delight Moment: Subtle heartbeat animation on the logo when the app loads
- Card hover effect: translateY(-5px) with border color change

### 3.5 Component Styling
- Cards: White background (light mode) / Dark background (dark mode) with 2px solid primary color border, 12px border radius
- Header: Primary color text with Fira Sans font, 2.5rem font size
- Smooth transitions (0.3s ease) for interactive elements
- Theme toggle button for switching between dark mode, light mode, and system default

## 4. Reference Files
1. Screenshot 2026-02-09 110908.png
2. Screenshot 2026-02-09 111017.png
3. Screenshot 2026-02-09 110950.png
4. Screenshot 2026-02-09 111003.png
5. Screenshot 2026-02-09 110936.png