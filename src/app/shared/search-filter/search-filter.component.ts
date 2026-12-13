import { Component, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faFilter } from '@fortawesome/free-solid-svg-icons';

/**
 * Vrstica za iskanje in filtriranje.
 * Uporabljena na strani z igrišči in na strani s tekmami.
 * (Filtriranje bo delovalo, ko bo dodan zaledni del.)
 */
@Component({
  selector: 'app-search-filter',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FaIconComponent],
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.css',
})
export class SearchFilterComponent {
  placeholder = input('Išči ...');
  filterLabel = input('Mesto');

  faMagnifyingGlass = faMagnifyingGlass;
  faFilter = faFilter;
}
