import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];

  searchText = '';
  selectedCourse = '';

  loading = false;
  errorMessage = '';
  successMessage = '';

  courses = [
    'Full Stack Software Development',
    'Data Science',
    'Artificial Intelligence'
  ];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // Load students from Spring Boot
  loadStudents(): void {

    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudents().subscribe({

      next: (data: Student[]) => {

        this.students = data;
        this.loading = false;

        // Update Angular view
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Error loading students:', error);

        this.errorMessage =
          'Unable to load students. Check backend connection.';

        this.loading = false;

        // Update Angular view
        this.cdr.detectChanges();
      }
    });
  }

  // Search students
  get filteredStudents(): Student[] {

    const search = this.searchText.trim().toLowerCase();

    return this.students.filter(student => {

      const matchesSearch =
        student.fullName.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search);

      const matchesCourse =
        !this.selectedCourse ||
        student.course === this.selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }

  // Edit student
  editStudent(id: number | undefined): void {

    if (id === undefined) {
      return;
    }

    this.router.navigate(['/edit-student', id]);
  }

  // Delete student
  deleteStudent(id: number | undefined): void {

    if (id === undefined) {
      return;
    }

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmed) {
      return;
    }

    this.studentService.deleteStudent(id).subscribe({

      next: () => {

        this.successMessage = 'Student deleted successfully!';

        this.loadStudents();

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Error deleting student:', error);

        this.errorMessage = 'Failed to delete student.';

        this.cdr.detectChanges();
      }
    });
  }

  // Clear search
  clearSearch(): void {
    this.searchText = '';
    this.selectedCourse = '';
  }
}