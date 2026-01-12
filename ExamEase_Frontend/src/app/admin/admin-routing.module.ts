import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ShowExamComponent } from './Exam/show-exam/show-exam.component';
import { AddExamComponent } from './Exam/add-exam/add-exam.component';
import { AddCourseComponent } from './Course/add-course/add-course.component';
import { DeleteCourseComponent } from './Course/delete-course/delete-course.component';
import { ShowCourseComponent } from './Course/show-course/show-course.component';
import { ShowDashboardComponent } from './Dashboard/show-dashboard/show-dashboard.component';
import { DeleteExamComponent } from './Exam/delete-exam/delete-exam.component';
import { DisplayQuestionComponent } from './Exam/display-question/display-question.component';
import { EditExamComponent } from './Exam/edit-exam/edit-exam.component';
import { FiltersComponent } from './Exam/filters/filters.component';
import { QuestionLibraryComponent } from './Exam/question-library/question-library.component';
import { AdminProfileComponent } from './Profile/admin-profile/admin-profile.component';
import { AddQuestionComponent } from './Question/add-question/add-question.component';
import { DeleteQuestionComponent } from './Question/delete-question/delete-question.component';
import { FilterQuestionComponent } from './Question/filter-question/filter-question.component';
import { ShowQuestionComponent } from './Question/show-question/show-question.component';
import { ShowResultComponent } from './Result/show-result/show-result.component';
import { DisplayExamsCardsComponent } from './Students/display-exams-cards/display-exams-cards.component';
import { ShowStudentComponent } from './Students/show-student/show-student.component';
import { AdminHomePageComponent } from './admin-home-page/admin-home-page.component';
import { EditCourseComponent } from './Course/edit-course/edit-course.component';
import { AuthGuard } from '../auth.guard';
import { QuestionDeleteComponent } from './exam/question-delete/question-delete.component';
import { ExcelSheetQuestionsComponent } from './question/excel-sheet-questions/excel-sheet-questions.component';
import { FilterResultComponent } from './result/filter-result/filter-result.component';
import { FilterCardsComponent } from './students/filter-cards/filter-cards.component';

const routes: Routes = [
   //admin
   {
    path: 'admin',
    component: AdminHomePageComponent,
    canActivate: [AuthGuard],
    children: [
      //exam
      {
        path: 'exam',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'details', // Default route
          },
          {
            path: 'details',
            component: ShowExamComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'addExam',
            component: AddExamComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'edit/:examid', //sending data through url
            component: EditExamComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'delete/:examid', //sending data through url
            component: DeleteExamComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'deleteQuestion/:questionid/:examid', //sending data through url
            component: QuestionDeleteComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'filters/:cid', //sending data through url
            component: FiltersComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'displayQuestion/:examid', //sending data through url
            component: DisplayQuestionComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'questionLibrary/:examid', //sending data through url
            component: QuestionLibraryComponent,
            canActivate: [AuthGuard]
          },
        ],
      },
      //question
      {
        path: 'question',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'details', // Default route
          },
          {
            path: 'details',
            component: ShowQuestionComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'addQuestion',
            component: AddQuestionComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'filters/:examid',
            component: FilterQuestionComponent,
            canActivate: [AuthGuard]
          },
          // {
          //   path:"edit",    //sending data through url
          //   component:EditExamComponent
          // },
          {
            path: 'delete/:questionid', //sending data through url
            component: DeleteQuestionComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'excelsheet/:examid', //sending data through url
            component: ExcelSheetQuestionsComponent,
            canActivate: [AuthGuard]
          },
        ],
      },
      //course
      {
        path: 'course',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'details', // Default route
          },
          {
            path: 'details',
            component: ShowCourseComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'addCourse',
            component: AddCourseComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'edit/:custId', //sending data through url
            component: EditCourseComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'delete/:courseId', //sending data through url
            component: DeleteCourseComponent,
            canActivate: [AuthGuard]
          },
        ],
      },
      //student
      {
        path: 'student',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'details', // Default route
          },
          {
            path: 'details',
            component: DisplayExamsCardsComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'assignStudent/:examid',
            component: ShowStudentComponent,
            canActivate: [AuthGuard]
          },
          {
            path:"filters/:id",    //sending data through url
            component:FilterCardsComponent
          },
          // {
          //   path:"delete",    //sending data through url
          //   component:DeleteExamComponent
          // },
        ],
      },
      //result
      {
        path: 'result',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'details', // Default route
          },
          {
            path: 'details',
            component: ShowResultComponent,
            canActivate: [AuthGuard]
          },
          {
            path: 'filter/:examid',
            component: FilterResultComponent, 
          },
        ],
      },
      // root
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        component: ShowDashboardComponent,
        canActivate: [AuthGuard]
      },
      {
        path: 'profile',
        component: AdminProfileComponent,
        canActivate: [AuthGuard]
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
