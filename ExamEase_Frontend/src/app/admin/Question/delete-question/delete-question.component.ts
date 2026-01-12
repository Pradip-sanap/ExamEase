import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestionService } from '../../../service/admin/question.service';

@Component({
  selector: 'app-delete-question',
  templateUrl: './delete-question.component.html',
  styleUrl: './delete-question.component.css'
})
export class DeleteQuestionComponent {

  questionid: any;

  constructor(
    private route: ActivatedRoute,
    private service: QuestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    //below code use for to get value from url.
    this.questionid = this.route.snapshot.paramMap.get('questionid');

    this.questionid = parseInt(this.questionid)

    this.service.deleteQuestionById(this.questionid).subscribe(
      (response) => {
        this.router.navigate(['/admin/question/details']);
        //render
      },
      (error) => {
        console.log('delete gets error :');
        console.log(error);
      }
    );
  }

}
