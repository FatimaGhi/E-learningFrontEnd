import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-instructors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './instructors.html',
  styleUrl: './instructors.css',
})
export class Instructors {


  instructors = [
    {
      name: 'Sarah Johnson',
      role: 'Full Stack Developer',
      rating: 4.9,
      students: 5200,
      image: 'https://i.pravatar.cc/200?img=1'
    },
    {
      name: 'Michael Chen',
      role: 'Data Scientist',
      rating: 4.8,
      students: 4800,
      image: 'https://i.pravatar.cc/200?img=2'
    },
    {
      name: 'Emma Wilson',
      role: 'UI/UX Designer',
      rating: 4.7,
      students: 3900,
      image: 'https://i.pravatar.cc/200?img=3'
    },
    {
      name: 'David Martinez',
      role: 'Marketing Expert',
      rating: 4.6,
      students: 3500,
      image: 'https://i.pravatar.cc/200?img=4'
    }
  ];

}
