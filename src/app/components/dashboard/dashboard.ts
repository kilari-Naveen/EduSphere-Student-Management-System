import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  students: Student[] = [];

  totalStudents = 0;
  fullStackStudents = 0;
  dataScienceStudents = 0;
  aiStudents = 0;

  loading = false;
  errorMessage = '';

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // Load dashboard data from Spring Boot
  loadDashboardData(): void {

    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudents().subscribe({

      next: (data: Student[]) => {

        this.students = data;

        // Total students
        this.totalStudents = data.length;

        // Full Stack students
        this.fullStackStudents = data.filter(
          student =>
            student.course === 'Full Stack Software Development'
        ).length;

        // Data Science students
        this.dataScienceStudents = data.filter(
          student =>
            student.course === 'Data Science'
        ).length;

        // Artificial Intelligence students
        this.aiStudents = data.filter(
          student =>
            student.course === 'Artificial Intelligence'
        ).length;

        this.loading = false;

        // Refresh Angular dashboard
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Dashboard loading error:', error);

        this.errorMessage =
          'Unable to load dashboard data. Check backend connection.';

        this.loading = false;

        // Refresh Angular dashboard
        this.cdr.detectChanges();
      }

    });
  }

  // Current date
  get todayDate(): string {

    return new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

  }
}