import { Component } from '@angular/core';
import { CoursesListComponent } from './courses-list/courses-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CoursesListComponent]
})
export class AppComponent {
  title = 'course-booking-system';
}