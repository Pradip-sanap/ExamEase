import { Component } from '@angular/core';
import { Question } from '../../../models/question';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestionService } from '../../../service/admin/question.service';
import { ExamService } from '../../../service/admin/exam.service';

@Component({
  selector: 'app-display-question',
  templateUrl: './display-question.component.html',
  styleUrl: './display-question.component.css'
})
export class DisplayQuestionComponent {

  examid: any;
  url:any
  allQuestions:Question[] = []

  constructor(
    private route: ActivatedRoute,
    private questionService: QuestionService,
    private service: ExamService,
    private router: Router
  ) {}

  ngOnInit(): void {
    
    
    this.examid = this.route.snapshot.paramMap.get('examid');

    this.examid = parseInt(this.examid)
 
    this.loadQuestions() 
  }

  loadQuestions(){
    this.questionService.getQuestionsByExamid(this.examid).subscribe((questions:Question[])=>{
      this.allQuestions = questions
      
    })
  }


}
