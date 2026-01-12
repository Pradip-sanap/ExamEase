import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../service/user.service';


@Component({
  selector: 'app-genral-instruction',
  templateUrl: './genral-instruction.component.html',
  styleUrl: './genral-instruction.component.css'
})
export class GenralInstructionComponent implements OnInit {

  examDuration!: string;

  constructor(private breadcrumbService: UserService) { }

  ngOnInit(): void {
    this.breadcrumbService.setActiveBreadcrumb('General Instruction');
    this.examDuration = sessionStorage.getItem('examDuration') ?? '';
  }


}
