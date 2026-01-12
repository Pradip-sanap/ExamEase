import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { SharedModule } from '../shared/shared.module';
import { LearnComponent } from './learn/learn.component';
import { ExamsComponent } from './exams/exams.component';
import { ResultsComponent } from './results/results.component';
import { EdiBuddyComponent } from './edi-buddy/edi-buddy.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { QuestionsComponent } from './exams/questions/questions.component';
import { BreadcrumbsComponent } from './results/breadcrumbs/breadcrumbs.component';
import { ExamInstructionComponent } from './results/exam-instruction/exam-instruction.component';
import { GenralInstructionComponent } from './results/genral-instruction/genral-instruction.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { CodingMockComponent } from './coding-mock/coding-mock.component';
import { CodingQuestionComponent } from './coding-question/coding-question.component';


@NgModule({
  declarations: [
    SignInComponent,
    SignUpComponent,
    UserDashboardComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    LearnComponent,
    ExamsComponent,
    ResultsComponent,
    EdiBuddyComponent,
    UserProfileComponent,
    BreadcrumbsComponent,
    ExamInstructionComponent,
    GenralInstructionComponent,
    QuestionsComponent,
    FeedbackComponent,
    CodingMockComponent,
    CodingQuestionComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CommonModule,
    FormsModule,
    UserRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    NgxChartsModule
  ],
  exports: [
    SignInComponent,
    SignUpComponent
  ]
})
export class UserModule { }
