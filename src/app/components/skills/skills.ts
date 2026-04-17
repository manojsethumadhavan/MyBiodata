import { Component, OnInit, signal } from '@angular/core';
import { SupabaseService, Skill } from '../../services/supabase.service';
import { KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [KeyValuePipe],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class SkillsComponent implements OnInit {
  skillsByCategory = signal<{ [key: string]: Skill[] }>({});
  loading = signal(true);

  constructor(private supabase: SupabaseService) {}

  async ngOnInit() {
    try {
      const { data, error } = await this.supabase.getSkills();
      if (error) throw error;
      
      const skills = data as Skill[] || [];
      const grouped = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
      }, {} as { [key: string]: Skill[] });

      this.skillsByCategory.set(grouped);

    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      this.loading.set(false);
    }
  }
}
