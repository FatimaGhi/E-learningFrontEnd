import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../shared/navbar/navbar';
import { Footer } from '../../shared/footer/footer';
import { Hero } from '../hero/hero';
import { Instructors } from '../instructors/instructors';
import { Courses } from '../courses/courses';
import { Testimonials } from '../testimonials/testimonials';
import { Cta } from '../cta/cta';
import { Featuressection } from '../featuressection/featuressection';

@Component({
  selector: 'app-home',
   standalone: true,
  imports: [CommonModule,
    Navbar,
    Footer,
    Hero,
    Featuressection,
    Courses,
    Instructors,
    Testimonials,
    Cta],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 
}
