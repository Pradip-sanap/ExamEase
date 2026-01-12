import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../../service/admin/course.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-delete-course',
  templateUrl: './delete-course.component.html',
  styleUrl: './delete-course.component.css'
})
export class DeleteCourseComponent {

  courseid: any;

  constructor(
    private route: ActivatedRoute,
    private service: CourseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    //below code use for to get value from url.
    this.courseid = this.route.snapshot.paramMap.get('courseId');
    

    this.service.deleteCourse(this.courseid).subscribe(
      (response) => {
        Swal.fire({
          title: '<strong>Success!</strong>',
          text: 'Course Deleted Succesfully!',
          icon: 'success',
          confirmButtonColor: "#091e5c",
          confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
        }).then(() => {
          this.router.navigate(['/admin/course/details']);
        });
      },
      (error) => {
        console.log(error);
      }
    );
  }

}
