import { Component, OnInit, signal } from '@angular/core';
import { SupabaseService, Profile } from '../../services/supabase.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  profile = signal<Profile | null>(null);
  loading = signal(true);

  constructor(private supabase: SupabaseService) {}

  async ngOnInit() {
    try {
      const { data, error } = await this.supabase.getProfile();
      if (error) throw error;
      this.profile.set(data as Profile);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      this.loading.set(false);
    }
  }
}
