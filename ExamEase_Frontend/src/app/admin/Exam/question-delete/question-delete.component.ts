import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestionService } from '../../../service/admin/question.service';

@Component({
  selector: 'app-question-delete',
  templateUrl: './question-delete.component.html',
  styleUrl: './question-delete.component.css'
})
export class QuestionDeleteComponent {

  questionid: any;
  examid:any;

  constructor(
    private route: ActivatedRoute,
    private service: QuestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    //below code use for to get value from url.
    this.questionid = this.route.snapshot.paramMap.get('questionid'); 
    this.questionid = parseInt(this.questionid)
    

    this.examid = this.route.snapshot.paramMap.get('examid'); 
    this.examid = parseInt(this.examid)
    

    this.service.deleteQuestionById(this.questionid).subscribe(
      (response) => {
        this.router.navigate(['/admin/exam/displayQuestion',this.examid]);
        //render
      },
      (error) => {
        console.log('delete gets error :');
        console.log(error);
      }
    );
  }

}
