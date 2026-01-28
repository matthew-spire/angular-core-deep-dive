import { Component, ElementRef, ViewChild } from '@angular/core';
import {COURSES} from '../db-data';
import { Course } from './model/course';
import { CourseCardComponent } from './course-card/course-card.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false
})
export class AppComponent {
  // coreCourse = COURSES[0];

  courses = COURSES;

  startDate = new Date(2026, 0, 1);

  // @ViewChild('')
  // card: CourseCardComponent;

  @ViewChild('cardRef')
  card: CourseCardComponent;

  @ViewChild('container')
  containerDiv: ElementRef;

  // onCourseSelected(course: Course) {
  //   console.log("App component - click event bubbled...", course);
  // }

  // onCourseSelected() {
  //   console.log(this.card);
  // }

  onCourseSelected() {
    console.log("containerDiv", this.containerDiv);
  }

  trackCourse(index: number, course: Course) {
    return course.id;
  }
}
