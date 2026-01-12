import { Component } from '@angular/core';
import { Color, LegendPosition, ScaleType } from '@swimlane/ngx-charts';
import { UserService } from '../../service/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {
  fullName : string = "";
  pendingexam : number = 0;
  examappeared : number = 0;
  performance : string = "No Perfomance";

  constructor(private userService : UserService) { }
  ngOnInit(): void {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') ?? '{}');
    this.fullName = currentUser.fullName;    
    this.getUserData(currentUser.userId);
  }

  getUserData(userId: number){
    this.userService.getUserData(userId).subscribe((object : any)=>{
      this.pendingexam = object.examsize;
      this.examappeared = object.appearedexam;
      this.performance = object.performance;
    })

    this.userService.getGraphData(userId).subscribe((object : any) => {
      console.log(object);
      
      let barChartData = object.map((item : any) => ({
        name: item.examname,
        value: item.percentage
      }));
      this.barChartData = barChartData;

      let pieChartData = object.map((item : any) => ({
        name: `Exam Name: ${item.examname} Total Marks: ${item.totalmarks}, Obtained Marks: ${item.marksobtained}`,
        value: item.percentage
      }));
      this.pieChartData = pieChartData;
      
    })
  }



  view: [number, number] = [600, 400];
  colorScheme: Color = { 
    domain: ['#FA7070','#A8DF8E','#9195F6','#FAAB78','#D80032', '#50C4ED'], 
    group: ScaleType.Ordinal, 
    selectable: true, 
    name: 'color', 
};
barChartData: { name: string, value: number }[] = [];
pieChartData: { name: string, value: string }[] = [];

  // Chart options
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = true;
  legendPosition = LegendPosition;
  showXAxisLabel = true;
  showYAxisLabel = true;
  xAxisLabel = 'Exam';
  yAxisLabel = 'Percentage';


}
