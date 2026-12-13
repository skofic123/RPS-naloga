import { Component } from '@angular/core';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { SearchFilterComponent } from '../../shared/search-filter/search-filter.component';
import { PitchCardComponent } from '../../shared/pitch-card/pitch-card.component';

@Component({
  selector: 'app-pitches',
  imports: [PageHeaderComponent, SearchFilterComponent, PitchCardComponent],
  templateUrl: './pitches.component.html',
  styleUrl: './pitches.component.css',
})
export class PitchesComponent {
  faLocationDot = faLocationDot;
}
