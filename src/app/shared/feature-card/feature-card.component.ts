import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faFutbol } from '@fortawesome/free-solid-svg-icons';

/**
 * Kartica z opisom funkcionalnosti (ikona, naslov, besedilo).
 * Uporabljena na domači strani in strani "O nas".
 */
@Component({
  selector: 'app-feature-card',
  imports: [FaIconComponent],
  templateUrl: './feature-card.component.html',
  styleUrl: './feature-card.component.css',
})
export class FeatureCardComponent {
  heading = input('Funkcionalnost');
  text = input('');
  icon = input<IconDefinition>(faFutbol);
}
