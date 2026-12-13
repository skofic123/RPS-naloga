import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { PitchesComponent } from './pages/pitches/pitches.component';
import { PitchDetailComponent } from './pages/pitch-detail/pitch-detail.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { AdminComponent } from './pages/admin/admin.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'GolZona – domov' },
  { path: 'igrisca', component: PitchesComponent, title: 'GolZona – igrišča' },
  { path: 'igrisca/:id', component: PitchDetailComponent, title: 'GolZona – podrobnosti igrišča' },
  { path: 'tekme', component: MatchesComponent, title: 'GolZona – odprte tekme' },
  { path: 'prijava', component: LoginComponent, title: 'GolZona – prijava' },
  { path: 'registracija', component: RegisterComponent, title: 'GolZona – registracija' },
  { path: 'profil', component: ProfileComponent, title: 'GolZona – moj profil' },
  { path: 'admin', component: AdminComponent, title: 'GolZona – administracija' },
  { path: 'o-nas', component: AboutComponent, title: 'GolZona – o nas' },
  { path: 'kontakt', component: ContactComponent, title: 'GolZona – kontakt' },
  { path: '**', redirectTo: '' },
];
