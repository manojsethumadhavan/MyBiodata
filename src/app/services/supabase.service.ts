import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  start_date: string;
  end_date: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  start_year: string;
  end_year: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  getProfile() {
    return this.supabase.from('biodata_profile').select('*').single();
  }

  getExperience() {
    return this.supabase.from('biodata_experience').select('*').order('start_date', { ascending: false });
  }

  getEducation() {
    return this.supabase.from('biodata_education').select('*').order('end_year', { ascending: false });
  }

  getSkills() {
    return this.supabase.from('biodata_skills').select('*');
  }
}
