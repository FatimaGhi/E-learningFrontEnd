import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
   testimonials = [
    {
      name: 'Alex Thompson',
      role: 'Software Engineer',
      text: 'This platform transformed my career. The courses are comprehensive and the instructors are world-class. I landed my dream job within 3 months!',
      image: 'https://i.pravatar.cc/100?img=5',
      rating: 5
    },
    {
      name: 'Maria Garcia',
      role: 'Data Analyst',
      text: 'Best investment I made in my education. The hands-on projects helped me understand complex concepts easily.',
      image: 'https://i.pravatar.cc/100?img=6',
      rating: 5
    }
  ];

}
