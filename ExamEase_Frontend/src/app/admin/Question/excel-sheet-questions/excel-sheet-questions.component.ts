import { Component } from '@angular/core';
import { QuestionService } from '../../../service/admin/question.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Question } from '../../../models/question';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-excel-sheet-questions',
  templateUrl: './excel-sheet-questions.component.html',
  styleUrl: './excel-sheet-questions.component.css'
})
export class ExcelSheetQuestionsComponent {

  constructor(
    private questionService: QuestionService,
    private router: Router,
    private route: ActivatedRoute,
    ) {}

    examid:any=0;

    ngOnInit(): void { 
      this.examid = this.route.snapshot.paramMap.get('examid');
    }

  questions:Question[]=[];

  uploadFile(event: any) {
    const file = event?.target?.files?.[0];
    if (!file) {
      console.error('No file selected');
      return;
    }
  
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      this.questions = XLSX.utils.sheet_to_json(worksheet, { raw: true }) as Question[];
  
      // Save questions to the database
      // this.saveQuestions(questions);
    };
    reader.readAsArrayBuffer(file);
  }
  
  saveQuestions() {
    if(this.questions.length==0){
      console.log("Not Selected");
      
      return ;
    }
    
    this.questions.forEach(question => {
      question.exam = this.examid
      this.questionService.addQuestion(question).subscribe(
        () => {
          this.router.navigate(['/admin/exam/displayQuestion/'+this.examid]);
        },
        (error) => {
          console.error('Error adding question:', error);
        }
      );
    });
  }

}
