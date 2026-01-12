import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { Router } from '@angular/router';
import { CourseService } from '../../../service/admin/course.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.component.html',
  styleUrl: './add-course.component.css'
})
export class AddCourseComponent {

  courseForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder, 
    private service: CourseService,
    private router: Router
  ) 
  { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.courseForm = this.formBuilder.group({
      courseName: ['', Validators.required],
      courseDescription: ['', Validators.required]
    });
  }

  saveCourse(): void {
    if (this.courseForm.valid) {
      const newCourse = { 
        coursename: this.courseForm.value.courseName,
        coursedescription: this.courseForm.value.courseDescription,
      }


      this.service.addCourse(newCourse).subscribe(
        () => {
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'Course Added Succesfully!',
            icon: 'success',
            confirmButtonColor: "#091e5c",
            confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
          }).then(() => {
            this.courseForm.reset();
            this.router.navigate(['/admin/course/details']);
          });
        },
        error => {
          console.error('Error adding customer:', error);
        }
      );
      // Reset the form after submission
      this.courseForm.reset();

    } else {
      // Handle form validation errors
      console.log('Form is invalid');
    }
  }

}
