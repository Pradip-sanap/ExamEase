import { Component } from '@angular/core';
import { CourseService } from '../../../service/admin/course.service';
import { Course } from '../../../models/course';

@Component({
  selector: 'app-show-course',
  templateUrl: './show-course.component.html',
  styleUrl: './show-course.component.css'
})
export class ShowCourseComponent {

  courses: Course[] = [];
  cardView:boolean=false

  //---------------Pagination------------------
  pagedCourses: Course[] = [];
  pageSize: number = 2;
  currentPage: number = 0;
  totalPages: number[] = [];

  constructor(private service : CourseService){}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {

    this.service.getAllCourses().subscribe(
      (courses: Course[]) => {
        this.courses = courses;
        // this.updatePagedCourses();
        
      },
      (error) => {
        console.error('Error loading courses:', error);
      }
    );
  }

  changeView(view:string){
    if(view=='cards'){
      this.cardView=true
    }else{
      this.cardView=false
    }
  }

  

  
}
