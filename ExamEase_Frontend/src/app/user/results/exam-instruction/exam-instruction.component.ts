import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-exam-instruction',
  templateUrl: './exam-instruction.component.html',
  styleUrl: './exam-instruction.component.css'
})

export class ExamInstructionComponent implements OnInit {
  examName!: string;
  examDuration!: string;
  agreeChecked: boolean = false;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.fetchExamDetails();
  }

  fetchExamDetails(): void {
    // Fetch exam details from the backend API using examId stored in session storage
    const examId = sessionStorage.getItem('examId');
    if (examId) {
      const url = `http://localhost:8080/exam/`;
      this.http.get<any>(`${url}getExamById/${examId}`).subscribe(
        (response) => {
          this.examName = response.examname;
          this.examDuration = response.examduration;
          console.log(response);

          // Store exam details in session storage
          sessionStorage.setItem('examName', this.examName);
          sessionStorage.setItem('examDuration', this.examDuration);
        },
        (error) => {
          console.error('Error fetching exam details:', error);
        }
      );
    } else {
      console.error('Exam ID not found in session storage');
    }
  }

  startTest(): void {

    if (this.agreeChecked) {
      window.location.href = '/user/exams/genralInstructions';
    } else {
      console.log('Please agree to the terms and conditions.');

    }
  }


}
