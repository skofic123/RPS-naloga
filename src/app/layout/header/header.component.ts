import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faFutbol,
  faBars,
  faRightToBracket,
  faRightFromBracket,
  faUserPlus,
  faUser,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    FaIconComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  auth = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  logout(): void {
    this.auth.logout();
    this.snackBar.open('Odjavljen si.', 'V redu', { duration: 3000 });
    this.router.navigate(['/']);
  }

  // Font Awesome ikone, uvožene prek TypeScripta
  faFutbol = faFutbol;
  faBars = faBars;
  faRightToBracket = faRightToBracket;
  faRightFromBracket = faRightFromBracket;
  faUserPlus = faUserPlus;
  faUser = faUser;
  faShieldHalved = faShieldHalved;
}
