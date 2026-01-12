import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminHomePageComponent } from './admin-home-page/admin-home-page.component';
import { AddCourseComponent } from './Course/add-course/add-course.component';
import { DeleteCourseComponent } from './Course/delete-course/delete-course.component';
import { EditCourseComponent } from './Course/edit-course/edit-course.component';
import { ShowCourseComponent } from './Course/show-course/show-course.component';
import { ShowDashboardComponent } from './Dashboard/show-dashboard/show-dashboard.component';
import { AddExamComponent } from './Exam/add-exam/add-exam.component';
import { DeleteExamComponent } from './Exam/delete-exam/delete-exam.component';
import { ShowExamComponent } from './Exam/show-exam/show-exam.component';
import { EditExamComponent } from './Exam/edit-exam/edit-exam.component';
import { FiltersComponent } from './Exam/filters/filters.component';
import { DisplayQuestionComponent } from './Exam/display-question/display-question.component';
import { QuestionLibraryComponent } from './Exam/question-library/question-library.component';
import { AdminProfileComponent } from './Profile/admin-profile/admin-profile.component';
import { AddQuestionComponent } from './Question/add-question/add-question.component';
import { DeleteQuestionComponent } from './Question/delete-question/delete-question.component';
import { FilterQuestionComponent } from './Question/filter-question/filter-question.component';
import { ShowQuestionComponent } from './Question/show-question/show-question.component';
import { ShowResultComponent } from './Result/show-result/show-result.component';
import { DeleteStudentComponent } from './Students/delete-student/delete-student.component';
import { DisplayExamsCardsComponent } from './Students/display-exams-cards/display-exams-cards.component';
import { ShowStudentComponent } from './Students/show-student/show-student.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { QuestionDeleteComponent } from './exam/question-delete/question-delete.component';
import { ExcelSheetQuestionsComponent } from './question/excel-sheet-questions/excel-sheet-questions.component';
import { FilterResultComponent } from './result/filter-result/filter-result.component';
import { FilterCardsComponent } from './students/filter-cards/filter-cards.component';


@NgModule({
  declarations: [
    AdminHomePageComponent,
    AddCourseComponent,
    DeleteCourseComponent,
    EditCourseComponent,
    ShowCourseComponent,
    ShowDashboardComponent,
    AddExamComponent,
    DeleteExamComponent,
    ShowExamComponent,
    EditExamComponent,
    FiltersComponent,
    DisplayQuestionComponent,
    QuestionLibraryComponent,
    AdminProfileComponent,
    AddQuestionComponent,
    DeleteQuestionComponent,
    FilterQuestionComponent,
    ShowQuestionComponent,
    ShowResultComponent,
    DeleteStudentComponent,
    DisplayExamsCardsComponent,
    ShowStudentComponent,
    QuestionDeleteComponent,
    ExcelSheetQuestionsComponent,
    FilterResultComponent,
    FilterCardsComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  exports:[
    AdminHomePageComponent
  ]
})
export class AdminModule { }
