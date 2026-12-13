import { Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCircleInfo,
  faBullseye,
  faHandshake,
  faMobileScreen,
  faUser,
  faShieldHalved,
  faBuilding,
} from '@fortawesome/free-solid-svg-icons';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { FeatureCardComponent } from '../../shared/feature-card/feature-card.component';

@Component({
  selector: 'app-about',
  imports: [FaIconComponent, PageHeaderComponent, FeatureCardComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  faCircleInfo = faCircleInfo;
  faBullseye = faBullseye;
  faHandshake = faHandshake;
  faMobileScreen = faMobileScreen;
  faUser = faUser;
  faShieldHalved = faShieldHalved;
  faBuilding = faBuilding;
}
