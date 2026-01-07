import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-courses-list',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './courses-list.component.html',
  styleUrl: './courses-list.component.css'
})
export class CoursesListComponent {
  title: string = 'Available Courses';
  courses = [
    {id: 1, name: 'Introduction to Angular', description: 'Learn angular in this course', price: 100, date: '01-07-2026'}
  ];
}