import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faFutbol,
  faCalendarCheck,
  faUsers,
  faMagnifyingGlass,
  faLocationDot,
  faTrophy,
} from '@fortawesome/free-solid-svg-icons';

import { PitchCardComponent } from '../../shared/pitch-card/pitch-card.component';
import { MatchCardComponent } from '../../shared/match-card/match-card.component';
import { FeatureCardComponent } from '../../shared/feature-card/feature-card.component';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatButtonModule,
    FaIconComponent,
    PitchCardComponent,
    MatchCardComponent,
    FeatureCardComponent,
    StatCardComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  faFutbol = faFutbol;
  faCalendarCheck = faCalendarCheck;
  faUsers = faUsers;
  faMagnifyingGlass = faMagnifyingGlass;
  faLocationDot = faLocationDot;
  faTrophy = faTrophy;
}
