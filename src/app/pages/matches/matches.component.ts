import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faUsers, faPlus } from '@fortawesome/free-solid-svg-icons';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { SearchFilterComponent } from '../../shared/search-filter/search-filter.component';
import { MatchCardComponent } from '../../shared/match-card/match-card.component';

@Component({
  selector: 'app-matches',
  imports: [MatButtonModule, FaIconComponent, PageHeaderComponent, SearchFilterComponent, MatchCardComponent],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css',
})
export class MatchesComponent {
  faUsers = faUsers;
  faPlus = faPlus;
}
