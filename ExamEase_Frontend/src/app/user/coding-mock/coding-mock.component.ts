import { Component } from '@angular/core';
import { CodingMock } from '../../models/codingMock';
import { CodingTestService } from '../../service/coding-test.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-coding-mock',
  templateUrl: './coding-mock.component.html',
  styleUrl: './coding-mock.component.css'
})
export class CodingMockComponent {
  codingMocks?: CodingMock[];

  constructor(private codingMockService: CodingTestService, private router : Router) { }

  ngOnInit(): void {
    this.fetchCodingMocks();
  }

  fetchCodingMocks(): void {
    this.codingMockService.getAllCodingMocks()
      .subscribe((data: CodingMock[]) => {
        this.codingMocks = data;
      });
  }
  startTest(mockId: number): void {
    this.router.navigate(['/user/coding', mockId]);
  }
}
