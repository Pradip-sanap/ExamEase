import { Component } from '@angular/core';
import { Question } from '../../../models/question';
import { Exam } from '../../../models/exam';
import { QuestionService } from '../../../service/admin/question.service';
import { ExamService } from '../../../service/admin/exam.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-show-question',
  templateUrl: './show-question.component.html',
  styleUrl: './show-question.component.css'
})
export class ShowQuestionComponent {

  allQuestions:Question[] = []
  allExams:Exam[] = []

  constructor(
    private questionService: QuestionService,
    private examService: ExamService,
    private router: Router,
    private route: ActivatedRoute

  ){}

  ngOnInit(): void {
    this.loadQuestions()
    this.loadExams()
    
  }
  replaceNewlines(question: string): string {
    return question.replace(/\n/g, '<br>');
  }

  loadQuestions(){
    this.questionService.getAllQuestionsForLibrary().subscribe((questions:Question[])=>{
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
