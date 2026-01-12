import { Component } from '@angular/core';
import { Exam } from '../../../models/exam';
import { Result } from '../../../models/result';
import { ActivatedRoute } from '@angular/router';
import { ExamService } from '../../../service/admin/exam.service';
import { ResultService } from '../../../service/admin/result.service';
import * as XLSX from 'xlsx'; // Import XLSX library

@Component({
  selector: 'app-filter-result',
  templateUrl: './filter-result.component.html',
  styleUrl: './filter-result.component.css'
})
export class FilterResultComponent {

  allResult: Result[] = []
  allExams:Exam[] = []
  examid:any = 0

  
  constructor(
    private resultService: ResultService,
    private examService: ExamService,
    private route: ActivatedRoute
    ,
  ) {}


  ngOnInit(): void {
    this.examid = this.route.snapshot.paramMap.get('examid'); 
    this.examid = parseInt(this.examid)

    this.getAllResult();
    this.loadExams()
  }

  getAllResult() {
    this.resultService.getAllResultByExamId(this.examid).subscribe((result: Result[])=>{
      this.allResult = result      
    })
  }

  changeExamid(examid:any){
    this.examid = examid
    this.getAllResult()
  }

  loadExams(){
    this.examService.getAllExams().subscribe((exams:Exam[])=>{
      this.allExams = exams
    })
  }

  //-------------------download excel sheet data -----------------------
  //  XLSX = require('xlsx');
  //  fs = require('fs'); 
  //  jsonData:any
    

  downloadResults(exam_id:any) {
    let exam_name:string=""
    this.examService.getExamById(exam_id).subscribe((data:Exam)=>{
      exam_name = data.examname
    })
    
    this.resultService.downloadResultsByExamId(exam_id).subscribe( (data) => {

        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
        const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
        const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        this.saveExcelFile(excelBuffer, `${exam_name}.xlsx`);
      
        
      },
      (error) => {
        console.log('Error downloading the file:', error);
      }
    );
  }
  // Save Excel file
  saveExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const downloadLink: HTMLAnchorElement = document.createElement('a');
    const url: string = window.URL.createObjectURL(data);
    downloadLink.href = url;
    downloadLink.download = fileName;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    setTimeout(() => {
      document.body.removeChild(downloadLink);
      window.URL.revokeObjectURL(url);
    }, 100);
  }

}
