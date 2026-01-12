import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexPageComponent } from './index-page/index-page.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AdminRoutingModule } from './admin/admin-routing.module';
import { UserRoutingModule } from './user/user-routing.module';

const routes: Routes = [
  {
    path: '',
    component: IndexPageComponent,
  },
  {
    path: '**', // Wildcard route to match any URL
    component: PageNotFoundComponent, // Redirect to PageNotFoundComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
    UserRoutingModule, 
    AdminRoutingModule 
  
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
