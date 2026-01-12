import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { LearnComponent } from './learn/learn.component';
import { ExamsComponent } from './exams/exams.component';
import { ResultsComponent } from './results/results.component';
import { EdiBuddyComponent } from './edi-buddy/edi-buddy.component';
import { UserProfileComponent } from './user-profile/user-profile.component';

import { QuestionsComponent } from './exams/questions/questions.component';
import { ExamInstructionComponent } from './results/exam-instruction/exam-instruction.component';
import { GenralInstructionComponent } from './results/genral-instruction/genral-instruction.component';
import { AuthGuard } from '../auth.guard';
import { FeedbackComponent } from './feedback/feedback.component';
import { CodingMockComponent } from './coding-mock/coding-mock.component';
import { CodingQuestionComponent } from './coding-question/coding-question.component';

const routes: Routes = [
  {
    path: "user",
    children: [
      {
        path: "signIn",
        component: SignInComponent
      },
      {
        path: "signUp",
        component: SignUpComponent
      },
      {
        path: "forgotPassword",
        component: ForgotPasswordComponent
      },
      {
        path: "resetPassword/:email",
        component: ResetPasswordComponent
      },
      {
        path: "userDashboard",
        component: UserDashboardComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "learn",
        component: LearnComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "exams",
        component: ExamsComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "feedback",
        component: FeedbackComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "results",
        component: ResultsComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "exams/genralInstructions",
        component: GenralInstructionComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "exams/examInstruction",
        component: ExamInstructionComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "exams/questions",
        component: QuestionsComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "ediBuddy",
        component: EdiBuddyComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "userProfile",
        component: UserProfileComponent,
        canActivate: [AuthGuard]
      },
      {
        path : 'mock',
        component : CodingMockComponent,
      },
      {
        path : "coding/:examId",
        component : CodingQuestionComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
