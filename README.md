Project Name: Velox Task Architect
Role: Lead Full-Stack Developer
Objective: Build a professional Kanban-style task management application with a focus on clean architecture and collaborative Git workflows.

Technical Stack:

Frontend: Next.js 14+ (App Router), TypeScript, Tailwind CSS.

Backend/Auth: Supabase (PostgreSQL, Row Level Security, Auth).

State Management: React Context or Zustand.

UI Components: Shadcn/UI for a polished, accessible interface.

Database Schema (Normalized):

profiles: id (UUID), username, avatar_url, updated_at.

boards: id, created_at, user_id (FK), title, color_theme.

columns: id, board_id (FK), title (e.g., "To Do"), order_index.

tasks: id, column_id (FK), user_id (FK), title, description, priority (low, med, high), due_date.

Phase 1 Goals:

Initialize a Next.js project with a strict TypeScript configuration.

Configure Supabase Auth to handle email/password signups.

Create a "Protected Route" for the Dashboard that only logged-in users can see.

Establish a "Mobile-First" responsive layout with a persistent sidebar.
