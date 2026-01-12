import { Component } from '@angular/core';
import { Exam } from '../../../models/exam';
import { Course } from '../../../models/course';
import { ExamToUser } from '../../../models/examToUser';
import { User } from '../../../models/user';
import { ExamService } from '../../../service/admin/exam.service';
import { CourseService } from '../../../service/admin/course.service';
import { StudentService } from '../../../service/admin/student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-display-exams-cards',
  templateUrl: './display-exams-cards.component.html',
  styleUrl: './display-exams-cards.component.css'
})
export class DisplayExamsCardsComponent {

  allExam: Exam[] = [];

  allCourses: Course[] = [];

  // allStudents: User[] = [];
  allAssignStudents: ExamToUser[] = [];

  allStudents: User[] = []

  constructor(
    private examService: ExamService,
    private courseService: CourseService,
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadExams();
    this.loadCourses();

    this.loadStudents();
    this.getAllAssignStudents();
  }

  

  calculateDaysRemaining(examtime: any) {
    // Parse the examtime string into a Date object
    const examDate = new Date(examtime);

    // Get the current date and time
    const currentDate = new Date();

    // Calculate the difference between the exam time and the current time
    const timeDifference = examDate.getTime() - currentDate.getTime();

    // Convert the time difference into days
    const daysRemaining = Math.ceil(timeDifference / (1000 * 3600 * 24));

    return daysRemaining;
  }

  loadExams() {
    this.examService.getAllExams().subscribe((exam: Exam[]) => {
      this.allExam = exam;
      this.allExam.forEach((exam) => {
        exam.examtime = this.calculateDaysRemaining(exam.examtime).toString();
      });
      
    });
  }

  loadCourses() {
    this.courseService.getAllCourses().subscribe((course: Course[]) => {
      this.allCourses = course;
    });
  }

  loadStudents() {
    this.studentService.getAllStudents().subscribe((user: User[]) => {
      this.allStudents = user;
    });
  }

  getAllAssignStudents() {
    this.examService.getAllAssignStudents().subscribe((obj: ExamToUser[]) => {
      this.allAssignStudents = obj;
    });
  }

 

  // Function to get the number of students assigned to a particular exam
  getAssignedStudentsCount(examId: any): number {
    return this.allAssignStudents.filter(
      (assign) => assign.exam?.examid === examId
    ).length;
  }

  // Function to get the total number of students for a particular exam
  getTotalStudentsCount(examId: any): number {
    // Assuming all students count is equal to the length of allAssignStudents array
    return this.allStudents.length;
  }

  // Function to calculate the progress percentage
  getProgressPercentage(examId: any): number {
    const assignedCount = this.getAssignedStudentsCount(examId);
    const totalCount = this.getTotalStudentsCount(examId);
    return (assignedCount / totalCount) * 100;
  }

}
