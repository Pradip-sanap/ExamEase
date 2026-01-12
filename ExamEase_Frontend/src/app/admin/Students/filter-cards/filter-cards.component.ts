import { Component } from '@angular/core';
import { Exam } from '../../../models/exam';
import { ExamToUser } from '../../../models/examToUser';
import { User } from '../../../models/user';
import { ExamService } from '../../../service/admin/exam.service';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../service/admin/student.service';

@Component({
  selector: 'app-filter-cards',
  templateUrl: './filter-cards.component.html',
  styleUrl: './filter-cards.component.css'
})
export class FilterCardsComponent {

  
  // allQuestions:Question[] = []
  allExams:Exam[] = []
  allExam:Exam[] = [];

  // allStudents: User[] = [];
  allAssignStudents: ExamToUser[] = [];

  allStudents: User[] = []

  id:any = undefined

  constructor(
    // private questionService: QuestionService,
    private examService: ExamService,
    private router: Router,
    private studentService: StudentService,
    private route: ActivatedRoute

  ){}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id'); 
    this.loadExams()

    this.loadStudents();
    this.getAllAssignStudents();
    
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

  refreshPage(idd:number){
    if(idd==2){
      this.id=2;
      this.loadExams()
    }
    if(idd==1){
      this.id=1;
      this.loadExams()
    }
  }
 

  loadExams(){
    this.examService.getAllExams().subscribe((exam: Exam[]) => {
      this.allExam = exam;
      this.allExam.forEach((exam) => {
        exam.examtime = this.calculateDaysRemaining(exam.examtime).toString();
      });
    });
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
