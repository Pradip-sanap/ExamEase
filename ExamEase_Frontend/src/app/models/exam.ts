export class Exam { 

  examid?:number = 0;
  examname:string = "";
  examduration:number = 0;
  examtime:string = "";
  course?:any;
  questions?:any;
  question?:any;

  constructor(id:number, name:string, duration:number, time:string, course:any ) {
    this.examid = id;
    this.examname = name;
    this.examduration = duration;
    this.examtime = time;
    this.course = course;
  }
}