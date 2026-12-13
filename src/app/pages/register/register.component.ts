import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '../../services/auth.service';

/** Registracija uporabnika (podatki se zaenkrat shranijo v brskalnik). */
@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    FaIconComponent,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  faUserPlus = faUserPlus;

  firstName = '';
  lastName = '';
  email = '';
  city = 'ljubljana';
  password = '';
  password2 = '';
  terms = false;

  error = '';

  submit(): void {
    this.error = this.validate();
    if (this.error) {
      return;
    }

    const result = this.auth.register({
      firstName: this.firstName.trim(),
      lastName: this.lastName.trim(),
      email: this.email,
      city: this.city,
      password: this.password,
    });

    if (result) {
      this.error = result;
      return;
    }

    this.snackBar.open(`Registracija uspešna. Pozdravljen, ${this.firstName}!`, 'V redu', { duration: 4000 });
    this.router.navigate(['/']);
  }

  private validate(): string {
    if (!this.firstName.trim() || !this.lastName.trim() || !this.email.trim() || !this.password) {
      return 'Izpolni vsa polja.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())) {
      return 'Vnesi veljaven e-poštni naslov.';
    }
    if (this.password.length < 8) {
      return 'Geslo mora imeti vsaj 8 znakov.';
    }
    if (this.password !== this.password2) {
      return 'Gesli se ne ujemata.';
    }
    if (!this.terms) {
      return 'Strinjati se moraš s pogoji uporabe.';
    }
    return '';
  }
}
