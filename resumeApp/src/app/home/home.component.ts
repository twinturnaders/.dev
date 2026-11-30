import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {NgFor, NgClass, NgIf} from '@angular/common';
import {ScrollRevealDirective} from '../shared/scroll-reveal.directive';

interface UniquePoint {
  title: string;
  summary: string;
  detail: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor, NgClass, ScrollRevealDirective, NgIf],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  uniquePoints: UniquePoint[] = [
    {
      title: 'Relentless learner',
      summary: 'I constantly teach myself the next tool the problem needs, and I actively seek the knowledge of others.',
      detail:
        'I learn by building real projects. If a problem needs PostGIS or TLS or a new library, I’m happy to go learn it and wire it up.',
    },
    {
      title: 'Teacher mindset',
      summary: 'I love being able to share knowledge.',
      detail:
        'As a peer tutor I’ve helped students who were ready to quit. I like finding the one concept that is blocking someone and reframing it with visuals, stories, or step-by-step examples until it clicks.',
    },
    {
      title: 'Civic & evidence-focused',
      summary: 'I gravitate toward problems where data and trust matter.',
      detail:
        'UtilityWatch and RightsLocker both came from real pain points around water bills and fragile evidence workflows. I like building tools that make systems more transparent, auditable, and fair.',
    },
    {
      title: 'Full-stack & infra comfortable',
      summary: 'I enjoy owning the path from schema to deployed app.',
      detail:
        'I’m comfortable modeling data, building APIs, wiring Angular UIs, and putting everything behind Nginx with HTTPS in Docker. That end-to-end view helps me debug across layers and design better systems.',
    },
    {
      title: 'Positive & resilient',
      summary: 'I bring steady energy even when things are messy.',
      detail:
        'Juggling school, family, and side projects has made me calm under pressure. I like being the person who says “okay, let’s slow down, find the root cause, and get this done” instead of panicking.',
    },
  ];

  activeIndex = 0;

  setActive(index: number) {
    this.activeIndex = index;
  }
}
