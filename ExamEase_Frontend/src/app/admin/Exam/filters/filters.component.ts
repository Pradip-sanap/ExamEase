import { Component } from '@angular/core';
import { Course } from '../../../models/course';
import { Exam } from '../../../models/exam';
import { ExamService } from '../../../service/admin/exam.service';
import { CourseService } from '../../../service/admin/course.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.css'
})
export class FiltersComponent {

  allExam: Exam[] = []

  allCourses: Course[] = []

  courseid: any = 0

  cardView:boolean=false;
 

  constructor(
    private examService: ExamService,
    private courseService: CourseService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.courseid = this.route.snapshot.paramMap.get('cid');

    this.loadExams(this.courseid);
    this.loadCourses();
  }

  loadExams(courseid:any) {
    
    this.examService.getExamByCourseId(courseid).subscribe((exams: Exam[]) => {
      this.allExam = exams;
 
    });
  }

  loadCourses() {
    this.courseService.getAllCourses().subscribe((course:Course[])=>{
      this.allCourses = course
      
    })
  }

  loadExamByCourseId(courseid:any){

    this.courseid = courseid; // Update the courseid here
    this.examService.getExamByCourseId(courseid).subscribe((exams: Exam[]) => {
        this.allExam = exams;
    });

     
  }

  changeView(view:string){
    if(view=='cards'){
      this.cardView=true
    }else{
      this.cardView=false
    }
  }
}
