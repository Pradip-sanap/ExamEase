import {  Component } from '@angular/core';
import { CourseService } from '../../../service/admin/course.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../../models/course';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-edit-course',
  templateUrl: './edit-course.component.html',
  styleUrl: './edit-course.component.css'
})
export class EditCourseComponent {

  courseid: any;
  courseobj!:Course 
  courseForm!: FormGroup  ;

  course_name:string = ""
  course_desc:string = ""


  constructor(
    private courseService: CourseService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private router: Router, 
    
  ){
    
  }

  ngOnInit(): void {

    this.courseid = this.route.snapshot.paramMap.get('custId');


    

    this.courseService.getCourseById(this.courseid).subscribe((cc: Course)=>{
      this.courseobj = cc
      this.course_name = cc.coursename
      this.course_desc = cc.coursedescription

      this.initForm();
    })
  
  }

  initForm(): void {
    this.courseForm = this.formBuilder.group({
      cname: [this.courseobj.coursename, Validators.required],
      cdesc: [this.courseobj.coursedescription, Validators.required]
    });
  }

 

  updateCourse(){ 
    if (this.courseForm.valid) {
      const newCourse = { 
        coursename: this.courseForm.value.cname,
        coursedescription: this.courseForm.value.cdesc,
      }
      // Call your service to save the course


      this.courseService.updateCourseById(this.courseid,newCourse).subscribe(()=>{
        Swal.fire({
          title: '<strong>Success!</strong>',
          text: 'Course Edited Succesfully!',
          icon: 'success',
          confirmButtonColor: "#091e5c",
          confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
        }).then(() => {
          this.router.navigate(['/admin/course/details']);
        });
        
      })
      // Reset the form after submission
      this.courseForm.reset();

    } else {
      // Handle form validation errors
      console.log('Form is invalid');
    }

  }

}
