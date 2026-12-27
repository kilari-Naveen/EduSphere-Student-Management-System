import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {

  isEditMode = false;
  studentId: number | null = null;

  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  student = {
    fullName: '',
    email: '',
    course: '',
    age: null as number | null
  };

  courses = [
    'Full Stack Software Development',
    'Data Science',
    'Artificial Intelligence'
  ];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isEditMode = true;
      this.studentId = Number(id);

      this.loadStudent(this.studentId);
    }
  }

  // Load student for editing
  loadStudent(id: number): void {

    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudentById(id).subscribe({
      next: (existingStudent) => {

        this.student = {
          fullName: existingStudent.fullName,
          email: existingStudent.email,
          course: existingStudent.course,
          age: existingStudent.age
        };

        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading student:', error);
        this.errorMessage = 'Unable to load student details.';
        this.loading = false;
      }
    });
  }

  // Save student
  onSubmit(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.student.fullName.trim() ||
      !this.student.email.trim() ||
      !this.student.course ||
      this.student.age === null
    ) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.student.age < 15 || this.student.age > 100) {
      this.errorMessage = 'Age must be between 15 and 100.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.student.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    const studentData = {
      fullName: this.student.fullName.trim(),
      email: this.student.email.trim(),
      course: this.student.course,
      age: this.student.age
    };

    this.saving = true;

    if (this.isEditMode && this.studentId !== null) {

      const updatedStudent: Student = {
        id: this.studentId,
        ...studentData
      };

      this.studentService.updateStudent(updatedStudent).subscribe({
        next: () => {
          this.saving = false;
          this.successMessage = 'Student updated successfully!';
          this.router.navigate(['/students']);
        },
        error: (error) => {
          console.error('Update error:', error);
          this.errorMessage = 'Failed to update student.';
          this.saving = false;
        }
      });

    } else {

      this.studentService.addStudent(studentData).subscribe({
        next: () => {
          this.saving = false;
          this.successMessage = 'Student registered successfully!';
          this.router.navigate(['/students']);
        },
        error: (error) => {
          console.error('Registration error:', error);
          this.errorMessage = 'Failed to register student.';
          this.saving = false;
        }
      });
    }
  }

  // Cancel form
  cancel(): void {
    this.router.navigate(['/students']);
  }
}