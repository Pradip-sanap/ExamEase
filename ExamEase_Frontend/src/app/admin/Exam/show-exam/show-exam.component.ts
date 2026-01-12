import { Component } from '@angular/core';
import { CourseService } from '../../../service/admin/course.service';
import { ExamService } from '../../../service/admin/exam.service';
import { Router } from '@angular/router';
import { Course } from '../../../models/course';
import { Exam } from '../../../models/exam';

@Component({
  selector: 'app-show-exam',
  templateUrl: './show-exam.component.html',
  styleUrl: './show-exam.component.css'
})
export class ShowExamComponent {

  allExam: Exam[] = []

  allCourses: Course[] = []

  cardView:boolean=false;
 

  constructor(
    private examService: ExamService,
    private courseService: CourseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadExams();
    this.loadCourses();
  }

  loadExams() {
    this.examService.getAllExams().subscribe((exam: Exam[]) => {
      this.allExam = exam;

    });
  }

  loadCourses() {
    this.courseService.getAllCourses().subscribe((course:Course[])=>{
      this.allCourses = course
      
    })
  }

  changeView(view:string){
    if(view=='cards'){
      this.cardView=true
    }else{
      this.cardView=false
    }
  }


}
