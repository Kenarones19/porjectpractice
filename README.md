# SIIT Senior High School - Alumni System

## Overview
This is an alumni management system for SIIT Senior High School that allows tracking and managing alumni information, events, and news.

## Features
- Alumni Directory with search and filtering
- Event Management
- News & Announcements
- Alumni Achievements
- Batch Management
- Admin Dashboard

## Tech Stack
- React + TypeScript
- Tailwind CSS
- Supabase (Database & Authentication)
- Lucide Icons

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Click "Connect to Supabase" button in the top right
   - Create a new project or connect to existing one
   - The environment variables will be automatically added to `.env`

4. Start the development server:
```bash
npm run dev
```

## Database Schema

### Tables

#### users
- Managed by Supabase Auth
- Contains authentication data

#### profiles
- id (uuid, primary key)
- user_id (uuid, foreign key to auth.users)
- first_name (text)
- last_name (text)
- graduation_year (integer)
- batch (text)
- email (text)
- phone (text)
- address (text)
- current_occupation (text)
- company (text)
- bio (text)
- profile_image (text)
- is_verified (boolean)
- created_at (timestamp)
- updated_at (timestamp)

#### achievements
- id (uuid, primary key)
- profile_id (uuid, foreign key to profiles)
- title (text)
- description (text)
- year (integer)
- category (text)
- created_at (timestamp)

#### education
- id (uuid, primary key)
- profile_id (uuid, foreign key to profiles)
- institution (text)
- degree (text)
- field_of_study (text)
- start_year (integer)
- end_year (integer)
- is_ongoing (boolean)
- created_at (timestamp)

#### events
- id (uuid, primary key)
- title (text)
- description (text)
- date (timestamp)
- location (text)
- image_url (text)
- registration_link (text)
- created_at (timestamp)
- created_by (uuid, foreign key to auth.users)

#### news
- id (uuid, primary key)
- title (text)
- content (text)
- category (text)
- image_url (text)
- created_at (timestamp)
- created_by (uuid, foreign key to auth.users)

## Admin Dashboard

Access the admin dashboard at `/admin` with admin credentials. Features include:

- User Management
- Content Moderation
- Event Management
- News Management
- Analytics

## Security

- Row Level Security (RLS) enabled on all tables
- Role-based access control
- Secure file uploads
- Input validation and sanitization