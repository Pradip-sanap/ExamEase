export class Course {
    courseid?: number | undefined = 0;
    coursename: string="";
    coursedescription: string="";
    exams?: number=0; 
  
    constructor(courseid:number,coursename: string, coursedescription: string, exams: number ) {
      this.courseid = courseid,
      this.coursename = coursename;
      this.coursedescription = coursedescription;
      this.exams = exams;
    }
}