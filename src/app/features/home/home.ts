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
  // mobileMenuOpen = false;

  // features = [
  //   {
  //     icon: '📚',
  //     title: 'Comprehensive Courses',
  //     description: 'Access to 500+ courses covering the latest technologies and skills'
  //   },
  //   {
  //     icon: '👥',
  //     title: 'Expert Instructors',
  //     description: 'Learn from industry professionals with years of real-world experience'
  //   },
  //   {
  //     icon: '🏆',
  //     title: 'Certificates & Tests',
  //     description: 'Earn recognized certificates after completing courses and passing assessments'
  //   },
  //   {
  //     icon: '📈',
  //     title: 'Career Growth',
  //     description: 'Track your progress and advance your career with our learning paths'
  //   }
  // ];

  // courses = [
  //   {
  //     id: 1,
  //     title: 'Full Stack Web Development',
  //     instructor: 'Sarah Johnson',
  //     rating: 4.8,
  //     students: 2450,
  //     duration: '12 weeks',
  //     modules: 24,
  //     image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop'
  //   },
  //   {
  //     id: 2,
  //     title: 'Data Science & Machine Learning',
  //     instructor: 'Michael Chen',
  //     rating: 4.9,
  //     students: 3200,
  //     duration: '16 weeks',
  //     modules: 32,
  //     image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
  //   },
  //   {
  //     id: 3,
  //     title: 'UI/UX Design Masterclass',
  //     instructor: 'Emma Wilson',
  //     rating: 4.7,
  //     students: 1890,
  //     duration: '10 weeks',
  //     modules: 20,
  //     image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
  //   },
  //   {
  //     id: 4,
  //     title: 'Digital Marketing Strategy',
  //     instructor: 'David Martinez',
  //     rating: 4.6,
  //     students: 2100,
  //     duration: '8 weeks',
  //     modules: 16,
  //     image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
  //   }
  // ];

  // instructors = [
  //   {
  //     name: 'Sarah Johnson',
  //     role: 'Full Stack Developer',
  //     rating: 4.9,
  //     students: 5200,
  //     image: 'https://i.pravatar.cc/200?img=1'
  //   },
  //   {
  //     name: 'Michael Chen',
  //     role: 'Data Scientist',
  //     rating: 4.8,
  //     students: 4800,
  //     image: 'https://i.pravatar.cc/200?img=2'
  //   },
  //   {
  //     name: 'Emma Wilson',
  //     role: 'UI/UX Designer',
  //     rating: 4.7,
  //     students: 3900,
  //     image: 'https://i.pravatar.cc/200?img=3'
  //   },
  //   {
  //     name: 'David Martinez',
  //     role: 'Marketing Expert',
  //     rating: 4.6,
  //     students: 3500,
  //     image: 'https://i.pravatar.cc/200?img=4'
  //   }
  // ];

  // testimonials = [
  //   {
  //     name: 'Alex Thompson',
  //     role: 'Software Engineer',
  //     text: 'This platform transformed my career. The courses are comprehensive and the instructors are world-class. I landed my dream job within 3 months!',
  //     image: 'https://i.pravatar.cc/100?img=5',
  //     rating: 5
  //   },
  //   {
  //     name: 'Maria Garcia',
  //     role: 'Data Analyst',
  //     text: 'Best investment I made in my education. The hands-on projects helped me understand complex concepts easily.',
  //     image: 'https://i.pravatar.cc/100?img=6',
  //     rating: 5
  //   }
  // ];

  // toggleMobileMenu(): void {
  //   this.mobileMenuOpen = !this.mobileMenuOpen;
  // }

  // onLogin(): void {
  //   alert('Login functionality - Connect to backend later!');
  // }

  // onSignup(): void {
  //   alert('Signup functionality - Connect to backend later!');
  // }

  // viewCourse(courseId: number): void {
  //   alert(`View course ${courseId} - Connect to backend later!`);
  // }

}
