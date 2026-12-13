import { Component, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarCheck, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '../../services/auth.service';

/** Potrjena rezervacija, ki se prikaže uporabniku. */
interface Reservation {
  pitch: string;
  date: string;
  start: string;
  end: string;
  durationText: string;
  price: string;
  isPublic: boolean;
  note: string;
  name: string;
}

/**
 * Obrazec za rezervacijo termina na igrišču.
 * Po potrditvi izpiše povzetek rezervacije (shranjevanje na strežnik še ni izdelano).
 */
@Component({
  selector: 'app-reservation-form',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    FaIconComponent,
  ],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css',
})
export class ReservationFormComponent {
  private auth = inject(AuthService);

  pitchName = input('Igrišče');
  pricePerHour = input(45);

  faCalendarCheck = faCalendarCheck;
  faCircleCheck = faCircleCheck;

  startHours = [16, 17, 18, 19, 20, 21];
  durations = [
    { minutes: 60, label: '1 ura' },
    { minutes: 90, label: '1,5 ure' },
    { minutes: 120, label: '2 uri' },
  ];

  date = new Date().toISOString().slice(0, 10);
  start = 18;
  duration = 60;
  note = '';
  isPublic = false;

  error = '';
  confirmed: Reservation | null = null;

  /** Cena glede na izbrano trajanje. */
  totalPrice(): string {
    return this.formatPrice((this.pricePerHour() * this.duration) / 60);
  }

  confirm(): void {
    if (!this.date) {
      this.error = 'Izberi datum.';
      return;
    }
    this.error = '';

    const user = this.auth.currentUser();
    const endMinutes = this.start * 60 + this.duration;
    const [y, m, d] = this.date.split('-');

    this.confirmed = {
      pitch: this.pitchName(),
      date: `${Number(d)}. ${Number(m)}. ${y}`,
      start: `${this.start}:00`,
      end: `${Math.floor(endMinutes / 60)}:${String(endMinutes % 60).padStart(2, '0')}`,
      durationText: this.durations.find((x) => x.minutes === this.duration)?.label ?? '',
      price: this.totalPrice(),
      isPublic: this.isPublic,
      note: this.note.trim(),
      name: user ? `${user.firstName} ${user.lastName}` : 'gost',
    };
  }

  newReservation(): void {
    this.confirmed = null;
  }

  private formatPrice(value: number): string {
    return value.toFixed(2).replace('.', ',') + ' €';
  }
}
