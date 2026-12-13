import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faFutbol } from '@fortawesome/free-solid-svg-icons';

/**
 * Večkratno uporabna glava strani (naslov, podnaslov, ikona).
 * Uporabljena na skoraj vseh straneh aplikacije.
 */
@Component({
  selector: 'app-page-header',
  imports: [FaIconComponent],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.css',
})
export class PageHeaderComponent {
  heading = input('Naslov strani');
  subtitle = input('');
  icon = input<IconDefinition>(faFutbol);
}
