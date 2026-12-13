import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faUsers, faEuroSign, faStar, faCalendarCheck } from '@fortawesome/free-solid-svg-icons';

/**
 * Kartica igrišča – večkratno uporabna komponenta.
 * Uporabljena na domači strani, seznamu igrišč in v administraciji.
 */
@Component({
  selector: 'app-pitch-card',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatChipsModule, FaIconComponent],
  templateUrl: './pitch-card.component.html',
  styleUrl: './pitch-card.component.css',
})
export class PitchCardComponent {
  name = input('Igrišče');
  location = input('Ljubljana');
  surface = input('Umetna trava');
  size = input('5 + 1');
  price = input(40);
  rating = input('4.5');
  pitchId = input(1);

  faLocationDot = faLocationDot;
  faUsers = faUsers;
  faEuroSign = faEuroSign;
  faStar = faStar;
  faCalendarCheck = faCalendarCheck;
}
