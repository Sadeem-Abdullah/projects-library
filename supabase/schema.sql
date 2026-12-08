-- ============================================================================
-- DIGITAL PROJECTS LIBRARY - COMPLETE SUPABASE SCHEMA, RLS & INITIAL SEED DATA
-- Run this entire script once in Supabase -> SQL Editor -> New Query
-- ============================================================================

-- 1. Enable UUID extension
create extension if not exists "pgcrypto";

-- 2. Teacher Profiles Table (linked to Supabase Auth users)
create table if not exists public.teacher_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'teacher' check (role in ('teacher', 'admin')),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Projects Table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  grade text not null check (grade in (
    'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 11'
  )),
  title text not null,
  description text not null,
  outcomes jsonb not null default '[]'::jsonb,
  video_url text default '',
  teacher_name text default '',
  additional_info text default '',
  status text not null default 'published' check (status in ('draft', 'published')),
  created_by uuid references public.teacher_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for fast grade filtering
create index if not exists idx_projects_grade on public.projects(grade);
create index if not exists idx_projects_status on public.projects(status);

-- 4. Automatic Profile Creation on Sign-Up
-- Note: The very first account registered automatically becomes 'admin' and is approved.
-- Every subsequent teacher account starts with role = 'teacher' and is_approved = false
-- until an administrator approves them in the Teacher Dashboard.
create or replace function public.handle_new_teacher()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  existing_count integer;
begin
  select count(*) into existing_count from public.teacher_profiles;

  insert into public.teacher_profiles (id, email, full_name, role, is_approved)
  values (
    new.id,
    new.email,
    coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), split_part(new.email, '@', 1)),
    case when existing_count = 0 then 'admin' else 'teacher' end,
    case when existing_count = 0 then true else false end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_teacher();

-- 5. Helper Functions for Row Level Security (RLS)
create or replace function public.is_approved_teacher()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.teacher_profiles
    where id = auth.uid()
      and (is_approved = true or role = 'admin')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.teacher_profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- 6. Enable Row Level Security (RLS)
alter table public.teacher_profiles enable row level security;
alter table public.projects enable row level security;

-- 7. RLS Policies for teacher_profiles
-- Teachers can view their own profile; Admins can view all teacher profiles
drop policy if exists "Teachers view own profile or admin views all" on public.teacher_profiles;
create policy "Teachers view own profile or admin views all"
  on public.teacher_profiles
  for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

-- Only Admins can approve/revoke teachers or change roles
drop policy if exists "Admins update teacher profiles" on public.teacher_profiles;
create policy "Admins update teacher profiles"
  on public.teacher_profiles
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 8. RLS Policies for projects
-- Public visitors (anon) can read ONLY published projects
drop policy if exists "Public visitors read published projects" on public.projects;
create policy "Public visitors read published projects"
  on public.projects
  for select
  to anon
  using (status = 'published');

-- Authenticated teachers can read all projects (published + drafts) to collaborate
drop policy if exists "Authenticated teachers read all projects" on public.projects;
create policy "Authenticated teachers read all projects"
  on public.projects
  for select
  to authenticated
  using (true);

-- Only approved teachers (or admins) can insert new projects
drop policy if exists "Approved teachers insert projects" on public.projects;
create policy "Approved teachers insert projects"
  on public.projects
  for insert
  to authenticated
  with check (
    public.is_approved_teacher()
    and created_by = auth.uid()
  );

-- Teachers can update their own projects (or legacy seed projects if admin); Admins can update any project
drop policy if exists "Teachers update own projects and admins update all" on public.projects;
create policy "Teachers update own projects and admins update all"
  on public.projects
  for update
  to authenticated
  using (
    public.is_admin()
    or (public.is_approved_teacher() and (created_by = auth.uid() or created_by is null))
  )
  with check (
    public.is_admin()
    or (public.is_approved_teacher() and (created_by = auth.uid() or created_by is null))
  );

-- Teachers can delete their own projects; Admins can delete any project
drop policy if exists "Teachers delete own projects and admins delete all" on public.projects;
create policy "Teachers delete own projects and admins delete all"
  on public.projects
  for delete
  to authenticated
  using (
    public.is_admin()
    or (public.is_approved_teacher() and (created_by = auth.uid() or created_by is null))
  );

-- 9. Preload Initial 14 Curriculum Projects (Grades 4, 5, 6, 7, 8, 9, 11)
insert into public.projects (grade, title, description, outcomes, video_url, teacher_name, additional_info, status)
values
  -- GRADE 4
  (
    'Grade 4',
    'Building My First Network',
    'Students create a PowerPoint presentation that illustrates a simple computer network. They identify desktop computers, a switch, a router, and a tablet, and show how devices connect through wired and wireless connections. They also animate data packets to demonstrate how information travels across a network.',
    '[
      "Identify the main devices in a simple computer network.",
      "Understand wired and wireless connections.",
      "Explain how data packets travel between devices.",
      "Use PowerPoint shapes, images, connections, and animations to create a visual network model."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 4',
    'Report in Word',
    'Students complete the textbook project on page 108 using Microsoft Word. They create a finished document following the textbook instructions and record a short video explaining their work in their own words.',
    '[
      "Apply Microsoft Word skills to complete a practical task.",
      "Follow written instructions to produce a finished document.",
      "Explain their work and communicate their ideas confidently."
    ]'::jsonb,
    '',
    '',
    'Note: The specific task details from textbook page 108 can be added later by the teacher.',
    'published'
  ),

  -- GRADE 5
  (
    'Grade 5',
    'Online Security Presentation',
    'Students create a presentation about online security. They explain why online security matters, identify a risk associated with a software program, and present practical ideas for protecting personal information and staying safe online.',
    '[
      "Understand the importance of online security.",
      "Identify potential online risks.",
      "Suggest practical ways to protect personal information.",
      "Organize information into clear and visually consistent presentation slides.",
      "Use images responsibly and credit their owners."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 5',
    'My Moving Sprite',
    'Students create a Scratch animation using a new sprite and backdrop. They arrange programming blocks to make the sprite move, think, turn around, return to its position, and say "Hello!".',
    '[
      "Select and customize a sprite and backdrop.",
      "Arrange programming blocks in the correct sequence.",
      "Use Motion and Looks blocks.",
      "Understand how events and instructions control a sprite.",
      "Develop sequencing and logical thinking skills."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),

  -- GRADE 6
  (
    'Grade 6',
    'Clean and Organize Sports Event Data',
    'Students use Microsoft Excel to clean and organize a spreadsheet containing student ticket information for different sports events. They apply consistent formatting, change the date format to Long Date, remove the row containing missing data, and organize the spreadsheet.',
    '[
      "Recognize incomplete and inconsistent data.",
      "Format spreadsheet information consistently.",
      "Identify and remove incomplete records.",
      "Improve data quality and organization.",
      "Understand why accurate data matters."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 6',
    'Space Explorer Game',
    'Students create a Space Explorer game in Scratch by following the textbook project. The game uses score and energy variables, loops, and if-then conditions, with code for different sprites and the game stage.',
    '[
      "Create a working game using Scratch.",
      "Use variables to manage score and energy.",
      "Apply loops and conditional statements.",
      "Understand how different sprites and scripts interact.",
      "Explain how the game works."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),

  -- GRADE 7
  (
    'Grade 7',
    'Google Forms – My Favorite Things',
    'Working in pairs, students create a Google Form titled "My Favorite Things". They customize the theme, add a title and description, and organize six or more questions into two sections. They use different question types, including short answer, multiple choice, checkboxes, and dropdown.',
    '[
      "Create and customize an online form.",
      "Organize questions into sections.",
      "Choose suitable question types.",
      "Collect information digitally.",
      "Collaborate with a partner."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 7',
    'Two Connected Screens',
    'Students design a two-screen application using MIT App Inventor. The first screen includes a button that opens the second screen. Students create their own design and content, using the Login Page example from class as inspiration.',
    '[
      "Design a simple multi-screen application.",
      "Use visual components to create an interface.",
      "Add a button to navigate between screens.",
      "Use Blocks to control application behavior.",
      "Develop creativity and problem-solving skills."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),

  -- GRADE 8
  (
    'Grade 8',
    'Excel Functions – Food Categories',
    'Students use Microsoft Excel functions to organize and analyze a food categories dataset. They apply TRANSPOSE, UNIQUE, FILTER, and XLOOKUP to rearrange data, identify unique categories, filter fruit items, and find the category of Pasta.',
    '[
      "Use Excel functions to manipulate data.",
      "Apply TRANSPOSE to rearrange information.",
      "Use UNIQUE to extract distinct values.",
      "Use FILTER to display selected records.",
      "Use XLOOKUP to retrieve information.",
      "Understand how formulas make data analysis more efficient."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 8',
    'Shopping List',
    'Students create a one-screen shopping list application using MIT App Inventor and TinyDB. The app includes three CheckBox components representing different shopping items. TinyDB saves each item''s checked or unchecked status and retrieves it when the application is reopened.',
    '[
      "Design a simple application interface.",
      "Use CheckBox components.",
      "Understand local data storage using TinyDB.",
      "Save and retrieve information.",
      "Understand how applications retain data after closing."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),

  -- GRADE 9
  (
    'Grade 9',
    'Network Security Report',
    'Students create a Microsoft Word report about network security measures for a small business. They recommend ways to improve employee account security, describe two additional security measures, and explain one advantage and one disadvantage of these measures.',
    '[
      "Understand network security measures.",
      "Research ways to protect employee accounts.",
      "Make security recommendations.",
      "Evaluate advantages and disadvantages.",
      "Develop research and report-writing skills."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 9',
    'Artificial Intelligence in Our Daily Life',
    'Students create a PowerPoint presentation explaining Artificial Intelligence and its applications in everyday life. They include real-life examples such as voice assistants, content recommendations, and facial recognition, and discuss the benefits and challenges of AI.',
    '[
      "Explain Artificial Intelligence in their own words.",
      "Identify AI applications in everyday life.",
      "Provide real-life examples.",
      "Discuss the benefits and challenges of AI.",
      "Develop research and presentation skills."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),

  -- GRADE 11
  (
    'Grade 11',
    'Emerging Technology and Technology Law',
    E'Students complete one of two Microsoft Word tasks.
Task 1: Predict how emerging technologies such as Artificial Intelligence, cloud computing, and Augmented Reality could influence the features and performance of a drawing application over the next five to ten years.
Task 2: Create a privacy policy for a drawing mobile application, covering data protection, intellectual property, and user rights.',
    '[
      "Understand emerging technologies and their possible impact.",
      "Connect technological innovation with legal and ethical responsibilities.",
      "Explore data protection and intellectual property.",
      "Communicate technical and legal ideas clearly."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  ),
  (
    'Grade 11',
    'OpenCV Functions',
    'Students work in Google Colab with Python, OpenCV, and Matplotlib. They arrange shuffled code snippets in the correct order, upload the image file flowers.jpg, rotate the image by 90 degrees, and display the result.',
    '[
      "Read and arrange code in the correct logical sequence.",
      "Use Python in Google Colab.",
      "Apply OpenCV functions to process an image.",
      "Use Matplotlib to display the output.",
      "Test and understand a simple image-processing program."
    ]'::jsonb,
    '',
    '',
    '',
    'published'
  );
