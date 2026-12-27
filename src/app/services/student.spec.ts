import { TestBed } from '@angular/core/testing';
import {
  provideHttpClient
} from '@angular/common/http';

import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { StudentService } from './student';
import { Student } from '../models/student';

describe('StudentService', () => {

  let service: StudentService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:8081/api/students';

  const mockStudents: Student[] = [
    {
      id: 1,
      fullName: 'Naveen Kilari',
      email: 'naveen@example.com',
      course: 'Full Stack Software Development',
      age: 22
    }
  ];

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        StudentService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(StudentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // Test 1: Service creation
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Test 2: Get all students
  it('should get all students', () => {

    service.getStudents().subscribe(students => {
      expect(students.length).toBe(1);
      expect(students[0].fullName).toBe('Naveen Kilari');
    });

    const request = httpMock.expectOne(apiUrl);

    expect(request.request.method).toBe('GET');

    request.flush(mockStudents);
  });

  // Test 3: Add student
  it('should add a student', () => {

    const newStudent = {
      fullName: 'Naveen Kilari',
      email: 'naveen@example.com',
      course: 'Full Stack Software Development',
      age: 22
    };

    service.addStudent(newStudent).subscribe(student => {
      expect(student.id).toBe(1);
    });

    const request = httpMock.expectOne(apiUrl);

    expect(request.request.method).toBe('POST');

    request.flush(mockStudents[0]);
  });

  // Test 4: Delete student
  it('should delete a student', () => {

    service.deleteStudent(1).subscribe(response => {
      expect(response).toBe('Student deleted successfully!');
    });

    const request = httpMock.expectOne(`${apiUrl}/1`);

    expect(request.request.method).toBe('DELETE');

    request.flush('Student deleted successfully!');
  });

});