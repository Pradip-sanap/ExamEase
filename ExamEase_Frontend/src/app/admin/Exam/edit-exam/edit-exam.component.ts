import { Component } from '@angular/core';
import { Course } from '../../../models/course';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Exam } from '../../../models/exam';
import { ExamService } from '../../../service/admin/exam.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../../service/admin/course.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-exam',
  templateUrl: './edit-exam.component.html',
  styleUrl: './edit-exam.component.css',
})
export class EditExamComponent {
  examid: any;
  examobj!: Exam;
  examForm!: FormGroup;
  allcourses:Course[] = [];
  todayDate = new Date().toISOString().slice(0, 16);

  // course_name:string = ""
  // course_desc:string = ""

  constructor(
    private examService: ExamService,
    private courseService: CourseService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.examid = this.route.snapshot.paramMap.get('examid');
    this.examService.getExamById(this.examid).subscribe((cc: Exam) => {
      this.examobj = cc;

      this.initForm();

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

  initForm(): void {
    this.examForm = this.formBuilder.group({
      ename: [this.examobj.examname, Validators.required],
      eDuration: [this.examobj.examduration, Validators.required],
      eTime: [this.examobj.examtime],
      eCourse: [{value: this.examobj.course.coursename, disabled: true}],
    });
  }

  saveExam() {
    if (this.examForm.valid) {
      const newExam = {
        examid: this.examid,
        examname: this.examForm.value.ename,
        examduration: this.examForm.value.eDuration,
        examtime: this.examForm.value.eTime,
        
      };
      // Call your service to save the course
      //console.log(newExam);

      this.examService.updateExam(this.examid, newExam).subscribe(() => {
        Swal.fire({
          title: '<strong>Success!</strong>',
          text: 'Exam Edited Succesfully!',
          icon: 'success',
          confirmButtonColor: "#091e5c",
          confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
        }).then(() => {
          this.router.navigate(['/admin/exam/details']);  
        });
      });
      // Reset the form after submission
      this.examForm.reset();
    } else {
      // Handle form validation errors
      console.log('Form is invalid');
    }
  }
}
