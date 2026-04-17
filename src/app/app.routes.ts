import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ExperienceComponent } from './components/experience/experience';
import { EducationComponent } from './components/education/education';
import { SkillsComponent } from './components/skills/skills';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'experience', component: ExperienceComponent },
  { path: 'education', component: EducationComponent },
  { path: 'skills', component: SkillsComponent },
  { path: '**', redirectTo: '' }
];
