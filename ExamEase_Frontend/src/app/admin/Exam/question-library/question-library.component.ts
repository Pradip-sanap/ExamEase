import { Component } from '@angular/core';
import { ExamService } from '../../../service/admin/exam.service';
import { Exam } from '../../../models/exam'; 
import { ActivatedRoute, Router } from '@angular/router';
import { Question } from '../../../models/question';
import { QuestionService } from '../../../service/admin/question.service';

@Component({
  selector: 'app-question-library',
  templateUrl: './question-library.component.html',
  styleUrl: './question-library.component.css'
})
export class QuestionLibraryComponent {

  allQuestions: Question[] = [];
  addedQuestions: Question[] = [] ;
  examid: any;
  questionObj: any;
  addedQuestionIds: number[] = [];

  constructor(
    private questionService: QuestionService,
    private examService: ExamService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.examid = this.route.snapshot.paramMap.get('examid');
    this.examid = parseInt(this.examid, 10);
    this.loadExam();
    
  }

  

  loadExam(): void {
    this.examService.getExamById(this.examid).subscribe((exams: Exam) => {
      this.addedQuestions = exams.questions;
      this.loadQuestions();
    });
  }

  loadQuestions(): void {
    this.questionService.getAllQuestionsForLibrary().subscribe((questions: Question[]) => {
      this.allQuestions = questions;

      this.allQuestions = this.allQuestions.filter(question => {
        // Check if the question is not present in addedQuestions
        return !this.addedQuestions.some(addedQuestion => addedQuestion.question == question.question);
      });

      
      
    });
  }

  addQuestionToExam(examid: any, questionId: any): void {
    if (this.addedQuestionIds.includes(questionId)) {
      // Question already added, do nothing
      return;
    }

    this.questionService.getQuestionById(questionId).subscribe((question: Question) => {
      this.questionObj = question;
      this.questionObj.questionid = undefined;
      this.questionObj.exam = examid;

      this.questionService.addQuestion(this.questionObj).subscribe(
        () => {
          this.addedQuestionIds.push(questionId); // Mark question as added
          this.allQuestions = this.allQuestions.filter(q => q.questionid !== questionId);
          this.questionObj = undefined;
        },
        error => {
          console.error('Error adding question:', error);
        }
      );
    }); 
  }

  getSpecificQuestion(q_id: any): Question | undefined {
    return this.allQuestions.find(question => question.questionid === q_id);
  }

 
}
