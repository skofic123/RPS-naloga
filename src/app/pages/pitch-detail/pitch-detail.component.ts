import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faLocationDot,
  faStar,
  faClock,
  faSquareParking,
  faShirt,
  faShower,
  faLightbulb,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { ReservationFormComponent } from '../../shared/reservation-form/reservation-form.component';

@Component({
  selector: 'app-pitch-detail',
  imports: [
    RouterLink,
    MatTabsModule,
    MatChipsModule,
    MatButtonModule,
    FaIconComponent,
    PageHeaderComponent,
    ReservationFormComponent,
  ],
  templateUrl: './pitch-detail.component.html',
  styleUrl: './pitch-detail.component.css',
})
export class PitchDetailComponent {
  faLocationDot = faLocationDot;
  faStar = faStar;
  faClock = faClock;
  faSquareParking = faSquareParking;
  faShirt = faShirt;
  faShower = faShower;
  faLightbulb = faLightbulb;
  faArrowLeft = faArrowLeft;
}
