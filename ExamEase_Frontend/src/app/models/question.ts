export class Question { 

    questionid?:number | undefined = 0;
    question:string = "";
    option1:String = "";
    option2:String = "";
    option3:String = "";
    option4:String = "";
    ans:number = 0;
    marks:number = 0;
    imageName:string="";
    exam?:any;
   
}