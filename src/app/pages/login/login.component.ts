import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faRightToBracket, faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';

import { AuthService } from '../../services/auth.service';

/** Prijava uporabnika (preverjanje zaenkrat poteka v brskalniku). */
@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    FaIconComponent,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  faRightToBracket = faRightToBracket;
  faEnvelope = faEnvelope;
  faLock = faLock;

  email = '';
  password = '';
  error = '';

  submit(): void {
    if (!this.email.trim() || !this.password) {
      this.error = 'Vnesi e-pošto in geslo.';
      return;
    }

    const result = this.auth.login(this.email, this.password);
    if (result) {
      this.error = result;
      return;
    }

    const name = this.auth.currentUser()?.firstName ?? '';
    this.snackBar.open(`Prijava uspešna. Pozdravljen, ${name}!`, 'V redu', { duration: 4000 });
    this.router.navigate(['/']);
  }
}
