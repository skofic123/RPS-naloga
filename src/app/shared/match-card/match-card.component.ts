import { Component, computed, inject, input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faClock, faLocationDot, faUsers, faTrophy, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '../../services/auth.service';

/**
 * Kartica tekme – večkratno uporabna komponenta.
 * Uporabljena na domači strani, strani s tekmami in v profilu.
 *
 * mode = 'join'   → gumb "Pridruži se", po kliku izpiše potrditev pridružitve
 * mode = 'manage' → gumb za preklic (npr. v profilu), po kliku označi tekmo kot preklicano
 */
@Component({
  selector: 'app-match-card',
  imports: [MatCardModule, MatButtonModule, MatProgressBarModule, FaIconComponent],
  templateUrl: './match-card.component.html',
  styleUrl: './match-card.component.css',
})
export class MatchCardComponent {
  private auth = inject(AuthService);
  private snackBar = inject(MatSnackBar);

  heading = input('Rekreativna tekma');
  day = input('15');
  month = input('DEC');
  time = input('18:00 – 19:30');
  pitch = input('Športni park Tivoli');
  level = input('Srednji nivo');
  players = input(8);
  maxPlayers = input(10);
  buttonText = input('Pridruži se');
  mode = input<'join' | 'manage'>('join');

  faClock = faClock;
  faLocationDot = faLocationDot;
  faUsers = faUsers;
  faTrophy = faTrophy;
  faCircleCheck = faCircleCheck;

  /** Ali se je uporabnik pridružil tej tekmi. */
  joined = signal(false);
  /** Ali je bila rezervacija / udeležba preklicana (način 'manage'). */
  cancelled = signal(false);

  /** Trenutno število igralcev (+1, če si se pridružil). */
  currentPlayers = computed(() => this.players() + (this.joined() ? 1 : 0));
  isFull = computed(() => this.currentPlayers() >= this.maxPlayers());
  freeSpots = computed(() => this.maxPlayers() - this.currentPlayers());

  /** Ime, na katerega je prijava (prijavljen uporabnik ali gost). */
  playerName = computed(() => {
    const user = this.auth.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : 'gost';
  });

  /** Delež zasedenih mest v odstotkih (za mat-progress-bar). */
  fillPercent(): number {
    return Math.round((this.currentPlayers() / this.maxPlayers()) * 100);
  }

  onAction(): void {
    if (this.mode() === 'manage') {
      this.cancelled.set(true);
      this.snackBar.open(`Preklicano: ${this.heading()}`, 'V redu', { duration: 3000 });
      return;
    }
    if (this.isFull()) {
      return;
    }
    this.joined.set(true);
    this.snackBar.open(`Pridružil si se tekmi: ${this.heading()}`, 'V redu', { duration: 3000 });
  }

  leave(): void {
    this.joined.set(false);
    this.snackBar.open(`Zapustil si tekmo: ${this.heading()}`, 'V redu', { duration: 3000 });
  }
}
