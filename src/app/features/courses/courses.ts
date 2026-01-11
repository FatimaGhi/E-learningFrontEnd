import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses',
   standalone: true,
  imports: [CommonModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
    @Output() viewCourse = new EventEmitter<number>();

  courses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      instructor: 'Sarah Johnson',
      rating: 4.8,
      students: 2450,
      duration: '12 weeks',
      modules: 24,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Data Science & Machine Learning',
      instructor: 'Michael Chen',
      rating: 4.9,
      students: 3200,
      duration: '16 weeks',
      modules: 32,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'UI/UX Design Masterclass',
      instructor: 'Emma Wilson',
      rating: 4.7,
      students: 1890,
      duration: '10 weeks',
      modules: 20,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Digital Marketing Strategy',
      instructor: 'David Martinez',
      rating: 4.6,
      students: 2100,
      duration: '8 weeks',
      modules: 16,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
    }
  ];

  onViewCourse(courseId: number): void {
    this.viewCourse.emit(courseId);
  }
}
