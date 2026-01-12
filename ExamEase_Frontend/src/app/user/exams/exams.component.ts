import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';



@Component({
  selector: 'app-exams',
  templateUrl: './exams.component.html',
  styleUrl: './exams.component.css'
})
export class ExamsComponent implements OnInit {
  all_Exam: any[] = []; // Fix variable name here
  userid: string = ''; // Initialize userid as an empty string

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit() {
    const currentUser = sessionStorage.getItem('currentUser');
    this.userid = currentUser ? JSON.parse(currentUser).userId : '';

    if (this.userid !== '') {
      console.log('Retrieved user id:', this.userid);
      this.fetchExams();
    } else {
      console.error('User id is null or empty. Cannot fetch exams.');
    }
  }

  fetchExams() {
    const url = `http://localhost:8080/exam/getExamsByUserId/${this.userid}`;
    this.http.get<any[]>(url).subscribe(
      (data) => {
        console.log(data);

        this.all_Exam = data; // Fix variable name here
      },
      (error) => {
        console.error('Error fetching exams:', error);
      }
    );
  }

  // Function to navigate to exam instruction page
  enterExam(examid: number): void {
    // Navigate to the exam instruction route
    sessionStorage.setItem('examId', examid.toString());
    this.router.navigate(['/user/exams/examInstruction']);
  }
}
