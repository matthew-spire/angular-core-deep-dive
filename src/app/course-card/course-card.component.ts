import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Course } from '../model/course';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'course-card',
  imports: [NgClass, NgStyle],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css',
})
export class CourseCardComponent implements OnInit {
  @Input({
    required: true
  })
  course: Course;

  @Input({
    required: true
  })
  index: number;

  @Output()
  courseSelected = new EventEmitter<Course>();

  constructor() {}

  ngOnInit() {}

  onCourseViewed() {
    console.log("Card component - button clicked...");

    this.courseSelected.emit(this.course);
  }

  cardClasses() {
    return {
      'beginner': this.course.category == 'BEGINNER'
    };
  }

  cardStyles() {
    return {
      'text-decoration': 'underline'
    };
  }
}
