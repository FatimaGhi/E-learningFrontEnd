import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-featuressection',
 standalone: true,
  imports: [CommonModule],
  templateUrl: './featuressection.html',
  styleUrl: './featuressection.css',
})
export class Featuressection {
   features = [
    { icon: '📚', title: 'Comprehensive Courses', description: '500+ courses' },
    { icon: '👥', title: 'Expert Instructors', description: 'Industry experts' },
    { icon: '🏆', title: 'Certificates', description: 'Recognized certificates' },
    { icon: '📈', title: 'Career Growth', description: 'Boost your career' }
  ];

}
