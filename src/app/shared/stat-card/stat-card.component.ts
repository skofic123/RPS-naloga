import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faChartLine } from '@fortawesome/free-solid-svg-icons';

/**
 * Kartica s statistiko (številka + opis + ikona).
 * Uporabljena na domači strani, v profilu in v administraciji.
 */
@Component({
  selector: 'app-stat-card',
  imports: [MatCardModule, FaIconComponent],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.css',
})
export class StatCardComponent {
  value = input('0');
  label = input('Statistika');
  icon = input<IconDefinition>(faChartLine);
}
