import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamService } from '../../../service/admin/exam.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-delete-exam',
  templateUrl: './delete-exam.component.html',
  styleUrl: './delete-exam.component.css'
})
export class DeleteExamComponent {
  examid: any;

  constructor(
    private route: ActivatedRoute,
    private service: ExamService,
    private router: Router
  ) {}

  ngOnInit(): void {
    //below code use for to get value from url.
    this.examid = this.route.snapshot.paramMap.get('examid');

    this.examid = parseInt(this.examid)

    this.service.deleteExamById(this.examid).subscribe(
      (response) => {
        Swal.fire({
          title: '<strong>Success!</strong>',
          text: 'Exam Deleted Succesfully!',
          icon: 'success',
          confirmButtonColor: "#091e5c",
          confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
        }).then(() => {
          this.router.navigate(['/admin/exam/details']);
        });
        //render
      },
      (error) => {
        console.log('delete gets error :');
        console.log(error);
      }
    );
  }
}
