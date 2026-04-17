import { Component, OnInit, signal } from '@angular/core';
import { SupabaseService, Education } from '../../services/supabase.service';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class EducationComponent implements OnInit {
  educations = signal<Education[]>([]);
  loading = signal(true);

  constructor(private supabase: SupabaseService) {}

  async ngOnInit() {
    try {
      const { data, error } = await this.supabase.getEducation();
      if (error) throw error;
      this.educations.set(data as Education[] || []);
    } catch (error) {
      console.error('Error fetching education:', error);
    } finally {
      this.loading.set(false);
    }
  }
}
