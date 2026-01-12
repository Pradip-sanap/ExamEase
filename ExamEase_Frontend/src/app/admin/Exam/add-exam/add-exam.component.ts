import { Component } from '@angular/core';
import { Course } from '../../../models/course';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CourseService } from '../../../service/admin/course.service';
import { Router } from '@angular/router';
import { ExamService } from '../../../service/admin/exam.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-exam',
  templateUrl: './add-exam.component.html',
  styleUrl: './add-exam.component.css'
})
export class AddExamComponent {

  
  examForm!: FormGroup;
  todayDate = new Date().toISOString().slice(0, 16);
  allcourses:Course[] = [];

  constructor(
    private formBuilder: FormBuilder, 
    private courseService: CourseService,
    private examService: ExamService ,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.examForm = this.formBuilder.group({
      examName: ['', Validators.required],
      examDuration: ['', Validators.required],
      examTime: ['', Validators.required],
      courseId: ['', Validators.required]
    });

    this.courseService.getAllCourses().subscribe(
      (courses: Course[]) => {
        this.allcourses = courses;
      },
      (error) => {
        console.error('Error loading courses:', error);
      }
    );
  }

  saveExam(): void {
    if (this.examForm.valid) {
      const newExam = {
        
        examname : this.examForm.value.examName,
        examduration : this.examForm.value.examDuration,
        examtime : this.examForm.value.examTime,
        course : this.examForm.value.courseId
      }

      this.examService.addExam(newExam).subscribe(
        () => {
         Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'Exam Added Succesfully!',
            icon: 'success',
            confirmButtonColor: "#091e5c",
            confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
          }).then(() => {
            this.examForm.reset();
            this.router.navigate(['/admin/exam/details']);  
          });
        },
        error => {
          console.error('Error adding customer:', error);
        }
      );

      this.examForm.reset();
    } else {
      // Handle form validation errors
      console.log('Form is invalid');
    }
  }


}
