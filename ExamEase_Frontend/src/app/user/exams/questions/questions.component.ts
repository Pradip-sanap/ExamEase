import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../service/user.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';


export interface ResultDTO {
  marksobtained: number;
  totalmarks: number;
  examname: string;
  studentname: string;
  percentage?: number; // Optional fields
  grade?: string;
  remarks?: string;
  status?: string;

}
@Component({
  selector: 'app-questions',
  templateUrl: './questions.component.html',
  styleUrl: './questions.component.css'
})


export class QuestionsComponent implements OnInit {


  testStarted = false;
  interval: any;
  selectedOptions: any = {};
  questions: any[] = [];
  examId: string = '';
  userId: string = '';
  copyCount = 0;
  tabShiftCount = 0;
  btabShiftCount: number = 0;
  constructor(private http: HttpClient, private userService: UserService, private router: Router) { }

  ngOnInit(): void {
    // Fetch exam ID from session storage
    this.examId = sessionStorage.getItem('examId') ?? '';
    this.userId = sessionStorage.getItem('userId') ?? '';
    const examDuration = sessionStorage.getItem('examDuration');

    if (this.examId && examDuration) {
      const durationInMinutes = parseInt(examDuration);
      this.startCountdown(durationInMinutes);
    }

    if (this.examId) {
      this.fetchQuestionsByExamId();
    }
    this.openFullScreenModal();

    this.addCopyPasteListener();
    this.addTabKeyListener();
    this.disableBackButton();
    this.disableTabShift();
  }

  ngOnDestroy(): void {
    this.enableTabShift();
  }

  // Inside the QuestionsComponent class

  // Helper method to calculate grade
  calculateGrade(percentage: number): string {
    if (percentage >= 90) {
      return "A+";
    } else if (percentage >= 80) {
      return "A";
    } else if (percentage >= 70) {
      return "B+";
    } else if (percentage >= 60) {
      return "B";
    } else if (percentage >= 50) {
      return "C+";
    } else if (percentage >= 35) {
      return "C";
    } else {
      return "F";
    }
  }

  // Helper method to calculate remarks
  calculateRemarks(percentage: number): string {
    if (percentage >= 50) {
      return "Passing";
    } else {
      return "Failing";
    }
  }

  // Helper method to calculate status
  calculateStatus(percentage: number): string {
    if (percentage >= 50) {
      return "Pass";
    } else {
      return "Fail";
    }
  }

  openFullScreenModal(): void {
    // Show the full-screen modal
    const fullscreenModal = document.getElementById('fullscreenModal');
    if (fullscreenModal) {
      fullscreenModal.classList.add('show');
      fullscreenModal.style.display = 'block';
    }
  }

  openFullScreen(): void {
    // Enter full-screen mode
    const elem = document.documentElement as any; // Type assertion to 'any'
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }

    // Hide the full-screen modal
    const fullscreenModal = document.getElementById('fullscreenModal');
    if (fullscreenModal) {
      fullscreenModal.classList.remove('show');
      fullscreenModal.style.display = 'none';
    }
  }
  fetchQuestionsByExamId(): void {
    // Make HTTP request to fetch questions by exam ID
    const url = `http://localhost:8080/question/`;
    this.http.get<any[]>(`${url}getQuestionsByExamid/${this.examId}`).subscribe(
      (response) => {
        this.questions = response;
      },
      (error) => {
        console.error('Error fetching questions by exam ID:', error);
        // Optionally, you can display an error message to the user
      }
    );
  }

  loadQuestionContent(questionId: string) {
    // Scroll to the selected question
    const questionElement = document.getElementById(`question_${questionId}`);
    if (questionElement) {
      questionElement.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    }
  }

  selectCard(questionId: string, selectedOption: number): void {
    // Update the selected option for the specified question
    const questionIndex = this.questions.findIndex(q => q.questionid === questionId);
    if (questionIndex !== -1) {
      this.questions[questionIndex].selectedOption = selectedOption;

      // Remove 'selected' class from all option cards in all questions
      document.querySelectorAll('.option-card').forEach((card) => {
        card.classList.remove('selected');
      });

      // Add 'selected' class to the clicked option card within the current question
      const selectedCard = document.querySelector(`#option${selectedOption}_card_${questionId}`);
      if (selectedCard) {
        selectedCard.classList.add('selected');
      }
    }

    // Update the selectedOptions object
    this.selectedOptions[questionId] = selectedOption;
  }







  startCountdown(targetDurationInMinutes: number): void {
    let targetDurationInSeconds = targetDurationInMinutes * 60; // Convert minutes to seconds
    let targetDate = new Date().getTime() + targetDurationInSeconds * 1000;

    let x = setInterval(function () {
      let now = new Date().getTime();
      let distance = targetDate - now;

      let hours = Math.floor(distance / (1000 * 60 * 60));
      let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      let seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const hoursElement = document.getElementById("hours");
      const minutesElement = document.getElementById("minutes");
      const secondsElement = document.getElementById("seconds");

      if (hoursElement && minutesElement && secondsElement) {
        hoursElement.innerHTML = hours < 10 ? "0" + hours : hours.toString();
        minutesElement.innerHTML = minutes < 10 ? "0" + minutes : minutes.toString();
        secondsElement.innerHTML = seconds < 10 ? "0" + seconds : seconds.toString();
      }

      if (distance <= 0) {
        clearInterval(x);
        document.getElementById("hours")!.innerHTML = "00";
        document.getElementById("minutes")!.innerHTML = "00";
        document.getElementById("seconds")!.innerHTML = "00";

        // Submit the test when the timer reaches zero
        document.getElementById("submitTest")!.click();
      }
    }, 1000);
  }

  calculateTotalMarks(): number {
    return this.questions.reduce((total, question) => total + question.marks, 0);
  } calculateScore(): void {
    let totalScore = 0;

    const totalQuestions = this.questions.length;
    const totalMarks = this.calculateTotalMarks();
    const myExamId = this.examId; // No need to parse, already stored as string
    const myUserId = this.userId; // No need to parse, already stored as string
    const url = "submitExam?";

    for (let i = 0; i < totalQuestions; i++) {
      const marksOfQuestion = this.questions[i].marks;
      const selectedOption = this.selectedOptions[this.questions[i].questionid];
      const correctOption = this.questions[i].ans;

      if (selectedOption === correctOption) {
        totalScore += marksOfQuestion;
      }
    }

    console.log('Total Score:', totalScore);
    document.getElementById("obtainedScore")!.innerHTML = totalScore.toString();

    const redirectUrl = `${url}scoreObtained=${totalScore}&totalmarks=${totalMarks}&examid=${myExamId}&userid=${myUserId}`;
    console.log('url:', redirectUrl);
    window.location.href = redirectUrl;
  }



  endTest(): void {
    if (this.questions && this.questions.length > 0) {
      let totalScore = 0;

      this.questions.forEach((question) => {
        const selectedOption = this.selectedOptions[question.questionid];
        if (selectedOption === question.ans) {
          totalScore += question.marks;
        }
      });

      const totalMarks = this.calculateTotalMarks();
      const percentage = (totalScore * 100) / totalMarks;
      const grade = this.calculateGrade(percentage);
      const remarks = this.calculateRemarks(percentage);
      const status = this.calculateStatus(percentage);

      const currentUserString = sessionStorage.getItem('currentUser');
      let fullNameFromCurrentUser: string = '';

      if (currentUserString) {
        const currentUser = JSON.parse(currentUserString);
        fullNameFromCurrentUser = currentUser.fullName ?? '';
      }

      const result: ResultDTO = {
        marksobtained: totalScore,
        totalmarks: totalMarks,
        examname: sessionStorage.getItem('examName') ?? '',
        studentname: fullNameFromCurrentUser,
        percentage: percentage,
        grade: grade,
        remarks: remarks,
        status: status
      };
      console.log(result);

      this.userService.submitExam(result).subscribe(
        (response) => {
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'Assessment Submitted!',
            icon: 'success',
            showConfirmButton: false,
            timer: 900
          }).then(() => {
            sessionStorage.removeItem('examId');
            sessionStorage.removeItem('examDuration');
            sessionStorage.removeItem('examName');
            this.router.navigate(['/user/feedback']);
          });
        },
        (error) => {
          console.error('Error submitting result:', error);
        }
      );
    } else {
      console.error('No questions available');
    }
  }

  addCopyPasteListener(): void {
    document.addEventListener('copy', () => {
      this.copyCount++;
      if (this.copyCount >= 3) {
        this.autoSubmitTest();
      } else {
        // Show alert for violation
        Swal.fire({
          title: 'Violation!',
          text: 'Copying is not allowed during the test.',
          icon: 'warning'
        });
      }
    });
  }

  addTabKeyListener(): void {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') {
        this.tabShiftCount++;
        if (this.tabShiftCount >= 2) {
          this.autoSubmitTest();
        } else if (event.key === 'Tab') {
          // Show alert for violation
          Swal.fire({
            title: 'Violation!',
            text: 'Tab shifting is not allowed during the test.',
            icon: 'warning'
          });
        }
      }
    });
  }

  disableTabShift(): void {
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }

  enableTabShift(): void {
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
  }

  handleVisibilityChange = () => {
    if (document.hidden) {
      console.log(this.btabShiftCount);
      this.btabShiftCount++;
      if (this.btabShiftCount >= 2) {
        this.autoSubmitTest();
      } else {
        Swal.fire({
          title: 'Violation!',
          text: 'Tab browser shifting is not allowed during the test.',
          icon: 'warning'
        });
      }
    }
  }

  disableBackButton(): void {
    history.pushState(null, '', window.location.href);
    window.onpopstate = function () {
      history.go(1);
    };
  }

  autoSubmitTest(): void {
    // Implement auto-submit logic here
    // For example:
    this.endTest(); // Assuming endTest submits the test
  }


}
