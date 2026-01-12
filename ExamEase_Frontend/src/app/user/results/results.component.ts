import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user.service';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent implements OnInit {
  results: any[] = [];

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') ?? '{}');
    this.getUserResult(currentUser.userId);
  }

  getUserResult(userId: number) {
    this.userService.getGraphData(userId).subscribe(
      (data: any) => {
        console.log(data);

        // Assuming data is an array of objects with different properties
        // Mapping received data to match the structure expected by the HTML template
        this.results = data.map((item: any) => ({
          examname: item.examname || '',
          marksobtained: item.marksobtained || 0,
          totalmarks: item.totalmarks || 0,
          percentage: item.percentage || 0,
          grade: item.grade || '',
          status: item.status || '',
          remarks: item.remarks || '',

        }));
      },
      (error: any) => {
        console.error('Error fetching user result:', error);
      }
    );
  }

}
