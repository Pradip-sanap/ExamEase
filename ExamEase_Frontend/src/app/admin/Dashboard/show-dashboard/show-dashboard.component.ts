import { Component } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { CourseService } from '../../../service/admin/course.service';
import { ExamService } from '../../../service/admin/exam.service';
import { QuestionService } from '../../../service/admin/question.service';
import { Exam } from '../../../models/exam';
import { StudentService } from '../../../service/admin/student.service';
import { Course } from '../../../models/course';
import { Question } from '../../../models/question';
import { User } from '../../../models/user';
import { ResultService } from '../../../service/admin/result.service';
import { Result } from '../../../models/result';

@Component({
  selector: 'app-show-dashboard',
  templateUrl: './show-dashboard.component.html',
  styleUrl: './show-dashboard.component.css',
})
export class ShowDashboardComponent {
  totalExams: number = 0;
  totalCourses: number = 0;
  totalQuestions: number = 0;
  totalStudents: number = 0;

  

  constructor(
    private courseService: CourseService,
    private examService: ExamService,
    private questionService: QuestionService,
    private studentService: StudentService,
    private resultService: ResultService
  ) {}

  ngOnInit(): void {
    this.loadExams();
    this.loadCourses();
    this.loadQuestions();
    this.loadStudents();

    this.loadResults();
    this.getDataForDoughnutChart()
  }

  loadExams() {
    this.examService.getAllExams().subscribe((objs: Exam[]) => {
      this.totalExams = objs.length;

    });
  }
  loadCourses() {
    this.courseService.getAllCourses().subscribe((objs: Course[]) => {
      this.totalCourses = objs.length;

    });
  }
  loadQuestions() {
    this.questionService.getAllQuestions().subscribe((objs: Question[]) => {
      this.totalQuestions = objs.length;

    });
  }
  loadStudents() {
    this.studentService.getAllStudents().subscribe((objs: User[]) => {
      this.totalStudents = objs.length;

    });
  }

  //----------------Graph code-------------------

  // variable for graph
  allResult: Result[] = [];
  uniqueExamNames: string[] = [];
  totalStudent: number[] = [];

  loadResults() {
    this.resultService.getAllStudents().subscribe((obj: Result[]) => {
      this.allResult = obj;

      this.setDataToLineChart();
      this.getUniqueExamCounts();

      this.renderedBarChart()
    });
  }

  setDataToLineChart() {
    this.uniqueExamNames = [
      ...new Set(this.allResult.map((result) => result.examname)),
    ];
  }

  getUniqueExamCounts() {
    const examCounts: { [examName: string]: number } = {};

    this.allResult.forEach((result) => {
      examCounts[result.examname] = (examCounts[result.examname] || 0) + 1;
    });


    for (const examName in examCounts) {
      if (examCounts.hasOwnProperty(examName)) {
        this.totalStudent.push(examCounts[examName]);
      }
    }

    // this.totalStudent.push(examCounts)
  }

  
  renderedBarChart() {
    new Chart('bar-chart', {
      type: 'bar',
      data: {
        labels: this.uniqueExamNames,
        datasets: [
          {
            label: 'Result',
            data: this.totalStudent,
            backgroundColor: [
              'rgb(255, 99, 132)',
              'rgb(54, 162, 235)',
              'rgb(255, 205, 86)',
              'rgb(255, 15, 86)',
              'rgb(100, 45, 86)',
              'rgb(105, 205, 200)',
            ],
            borderWidth: 2,
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  }

//------------------rendered Doughnut chart-------------------

  allExams : Exam[] = []
  examNames: string[] = []
  questionsCount: any[] = []

  getDataForDoughnutChart(){
      this.examService.getAllExams().subscribe((exams:Exam[])=>{
        this.allExams = exams

        this.allExams.forEach((exam:Exam)=>{
          this.examNames.push(exam.examname)
          this.questionsCount.push(exam.questions.length)
        })
        this.renderedDoughnutChart()
        
        
      })
  }

  renderedDoughnutChart() {
    new Chart('doughnut-chart', {
      type: 'doughnut',
      data: {
        labels: this.examNames,
        datasets: [
          {
            label: 'Questions Count',
            data: this.questionsCount,
            backgroundColor: [
              'rgb(155, 99, 132)',
              'rgb(47, 162, 235)',
              'rgb(62, 205, 86)',
              'rgb(35, 15, 86)',
              'rgb(85, 45, 86)',
              'rgb(165, 205, 200)',
            ],
            hoverOffset: 4,
          },
        ],
      },
      // options: {
      //   scales: {
      //     y: {
      //       beginAtZero: true,
      //     },
      //   },
      // },
    });
  }

}
