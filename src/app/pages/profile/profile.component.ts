import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { faUser, faCalendarCheck, faFutbol, faTrophy } from '@fortawesome/free-solid-svg-icons';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { MatchCardComponent } from '../../shared/match-card/match-card.component';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';

/** Profil prijavljenega igralca (vloga: uporabnik). */
@Component({
  selector: 'app-profile',
  imports: [
    MatTabsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    PageHeaderComponent,
    MatchCardComponent,
    StatCardComponent,
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  faUser = faUser;
  faCalendarCheck = faCalendarCheck;
  faFutbol = faFutbol;
  faTrophy = faTrophy;
}
