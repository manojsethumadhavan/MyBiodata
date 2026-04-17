import { Component, OnInit, signal } from '@angular/core';
import { SupabaseService, Experience } from '../../services/supabase.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-experience',
  imports: [DatePipe],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class ExperienceComponent implements OnInit {
  experiences = signal<Experience[]>([]);
  loading = signal(true);

  constructor(private supabase: SupabaseService) {}

  async ngOnInit() {
    try {
      const { data, error } = await this.supabase.getExperience();
      if (error) throw error;
      this.experiences.set(data as Experience[] || []);
    } catch (error) {
      console.error('Error fetching experience:', error);
    } finally {
      this.loading.set(false);
    }
  }
}
