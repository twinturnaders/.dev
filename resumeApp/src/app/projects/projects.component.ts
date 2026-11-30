import { Component } from '@angular/core';
import {ScrollRevealDirective} from '../shared/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  imports: [ScrollRevealDirective]
})
export class ProjectsComponent {}
