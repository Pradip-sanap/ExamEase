import { Component } from '@angular/core';
import { UserService } from '../../../service/user.service';

@Component({
  selector: 'app-breadcrumbs',
  templateUrl: './breadcrumbs.component.html',
  styleUrl: './breadcrumbs.component.css'
})
export class BreadcrumbsComponent {
  activeBreadcrumb: string = '';

  constructor(private breadcrumbService: UserService) { }

  ngOnInit(): void {
    this.breadcrumbService.activeBreadcrumb$.subscribe(breadcrumb => {
      this.activeBreadcrumb = breadcrumb;
    });
  }
}
