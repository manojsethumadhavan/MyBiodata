-- Create biodata_profile table
CREATE TABLE public.biodata_profile (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    bio TEXT,
    email TEXT,
    phone TEXT,
    location TEXT,
    github TEXT,
    linkedin TEXT
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.biodata_profile ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access on profile" 
    ON public.biodata_profile FOR SELECT 
    USING (true);


-- Create biodata_experience table
CREATE TABLE public.biodata_experience (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    description TEXT
);

ALTER TABLE public.biodata_experience ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on experience" 
    ON public.biodata_experience FOR SELECT 
    USING (true);


-- Create biodata_education table
CREATE TABLE public.biodata_education (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    institution TEXT NOT NULL,
    degree TEXT NOT NULL,
    start_year TEXT NOT NULL,
    end_year TEXT NOT NULL
);

ALTER TABLE public.biodata_education ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on education" 
    ON public.biodata_education FOR SELECT 
    USING (true);


-- Create biodata_skills table
CREATE TABLE public.biodata_skills (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL
);

ALTER TABLE public.biodata_skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on skills" 
    ON public.biodata_skills FOR SELECT 
    USING (true);


-- ==========================================
-- INSERT SOME DUMMY DATA TO GET YOU STARTED
-- ==========================================

INSERT INTO public.biodata_profile (name, title, bio, email, phone, location, github, linkedin)
VALUES (
    'John Doe', 
    'Senior Full Stack Developer', 
    'Passionate software engineer with over 5 years of experience building scalable web applications. I specialize in Angular, Node.js, and Supabase.', 
    'john.doe@example.com', 
    '+1 (555) 123-4567', 
    'San Francisco, CA', 
    'https://github.com/johndoe', 
    'https://linkedin.com/in/johndoe'
);

INSERT INTO public.biodata_experience (company, role, start_date, end_date, description)
VALUES 
    ('Tech Solutions Inc.', 'Senior Frontend Engineer', '2021-06-01', NULL, 'Led the migration of a legacy dashboard to Angular 18, improving performance by 40% and developer productivity. Mentored junior engineers and established code quality standards.'),
    ('Creative Digital Agency', 'Web Developer', '2018-03-15', '2021-05-30', 'Developed modern, responsive websites for various clients. Integrated CMS solutions and built custom animations using CSS and JavaScript.');

INSERT INTO public.biodata_education (institution, degree, start_year, end_year)
VALUES 
    ('University of Technology', 'Master of Science in Computer Science', '2016', '2018'),
    ('State University', 'Bachelor of Science in Software Engineering', '2012', '2016');

INSERT INTO public.biodata_skills (name, category)
VALUES 
    ('Angular', 'Frontend'),
    ('TypeScript', 'Frontend'),
    ('HTML & CSS', 'Frontend'),
    ('Node.js', 'Backend'),
    ('Supabase', 'Backend'),
    ('PostgreSQL', 'Backend'),
    ('Git & GitHub', 'Tools'),
    ('Figma', 'Tools');
