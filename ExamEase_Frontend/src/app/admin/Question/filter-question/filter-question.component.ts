import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; 
import { Exam } from '../../../models/exam';
import { Question } from '../../../models/question';
import { ExamService } from '../../../service/admin/exam.service';
import { QuestionService } from '../../../service/admin/question.service';

@Component({
  selector: 'app-filter-question',
  templateUrl: './filter-question.component.html',
  styleUrl: './filter-question.component.css'
})
export class FilterQuestionComponent {

  allQuestions:Question[] = []
  allExams:Exam[] = []

  examid:any = undefined

  constructor(
    private questionService: QuestionService,
    private examService: ExamService,
    private router: Router,
    private route: ActivatedRoute

  ){}

  ngOnInit(): void {
    this.examid = this.route.snapshot.paramMap.get('examid');
    this.loadQuestions(this.examid)
    this.loadExams()
    
  }
 
  replaceNewlines(question: string): string {
    return question.replace(/\n/g, '<br>');
  }

  loadQuestions(examid:any){
    this.examid = examid
    this.questionService.getQuestionsByExamid(examid).subscribe((questions:Question[])=>{
      this.allQuestions = questions
      this.allQuestions.forEach((question:Question)=>{
        question.question = this.replaceNewlines(question.question)
      })

    })
  }

  loadExams(){
   
    this.examService.getAllExams().subscribe((exams:Exam[])=>{
      this.allExams = exams
      
      
    })
  }
}
