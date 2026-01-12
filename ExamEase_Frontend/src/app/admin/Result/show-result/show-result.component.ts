import { Component } from '@angular/core';
import { Result } from '../../../models/result';
import { ResultService } from '../../../service/admin/result.service';
import { Exam } from '../../../models/exam';
import { ExamService } from '../../../service/admin/exam.service';

@Component({
  selector: 'app-show-result',
  templateUrl: './show-result.component.html',
  styleUrl: './show-result.component.css'
})
export class ShowResultComponent {

  allResult: Result[] = []
  allExams:Exam[] = []

  
  constructor(
    private resultService: ResultService,
    private examService: ExamService,
  ) {}


  ngOnInit(): void {
    this.getAllResult();
    this.loadExams()
  }

  getAllResult() {
    this.resultService.getAllStudents().subscribe((result: Result[])=>{
      this.allResult = result
      
    })
  }

  loadExams(){
    this.examService.getAllExams().subscribe((exams:Exam[])=>{
      this.allExams = exams
    })
  }

}
