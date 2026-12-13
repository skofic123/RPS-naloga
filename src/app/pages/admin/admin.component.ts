import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faShieldHalved,
  faCalendarCheck,
  faUsers,
  faLocationDot,
  faEuroSign,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';
import { PitchCardComponent } from '../../shared/pitch-card/pitch-card.component';

/** Vrstica tabele rezervacij (statični primer podatkov). */
interface ReservationRow {
  id: number;
  user: string;
  pitch: string;
  date: string;
  time: string;
  status: string;
}

/** Vrstica tabele uporabnikov (statični primer podatkov). */
interface UserRow {
  name: string;
  email: string;
  role: string;
  registered: string;
}

/** Nadzorna plošča administratorja (vloga: administrator). */
@Component({
  selector: 'app-admin',
  imports: [
    MatTabsModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FaIconComponent,
    PageHeaderComponent,
    StatCardComponent,
    PitchCardComponent,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  faShieldHalved = faShieldHalved;
  faCalendarCheck = faCalendarCheck;
  faUsers = faUsers;
  faLocationDot = faLocationDot;
  faEuroSign = faEuroSign;
  faPlus = faPlus;

  reservationColumns = ['id', 'user', 'pitch', 'date', 'time', 'status'];
  reservations: ReservationRow[] = [
    { id: 1042, user: 'Luka Novak', pitch: 'Športni park Tivoli', date: '15. 12. 2026', time: '19:00', status: 'Potrjena' },
    { id: 1043, user: 'Ana Medved', pitch: 'Arena Ljudski vrt', date: '16. 12. 2026', time: '18:00', status: 'V obdelavi' },
    { id: 1044, user: 'Jan Kos', pitch: 'Dvorana Zlatorog', date: '17. 12. 2026', time: '20:00', status: 'Potrjena' },
    { id: 1045, user: 'Maja Horvat', pitch: 'ŠRC Stožice', date: '18. 12. 2026', time: '17:00', status: 'Preklicana' },
    { id: 1046, user: 'Nik Zupan', pitch: 'Igrišče Bonifika', date: '19. 12. 2026', time: '21:00', status: 'Potrjena' },
  ];

  userColumns = ['name', 'email', 'role', 'registered'];
  users: UserRow[] = [
    { name: 'Luka Novak', email: 'luka.novak@primer.si', role: 'Uporabnik', registered: '02. 09. 2026' },
    { name: 'Ana Medved', email: 'ana.medved@primer.si', role: 'Uporabnik', registered: '14. 10. 2026' },
    { name: 'Peter Kralj', email: 'peter.kralj@primer.si', role: 'Upravljavec igrišča', registered: '01. 09. 2026' },
    { name: 'Admin GolZona', email: 'admin@golzona.si', role: 'Administrator', registered: '01. 09. 2026' },
  ];
}
