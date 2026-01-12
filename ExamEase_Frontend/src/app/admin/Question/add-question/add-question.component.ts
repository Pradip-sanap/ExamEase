import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ExamService } from '../../../service/admin/exam.service';
import { Router } from '@angular/router';
import { QuestionService } from '../../../service/admin/question.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-question',
  templateUrl: './add-question.component.html',
  styleUrl: './add-question.component.css'
})
export class AddQuestionComponent {
  questionForm!: FormGroup;
  allexams: any[] = []; // Assuming exams is an array of exam objects
  difficulty:number = 0
  childBtn:any
  fileToUpload: File | null = null; // Track the selected file

  constructor(
    private formBuilder: FormBuilder, 
    private examService: ExamService,
    private questionService: QuestionService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadExams();
  }

  initForm(): void {
    this.questionForm = this.formBuilder.group({
      question: ['', [Validators.required, Validators.maxLength(900)]],
      option1: ['', Validators.required],
      option2: ['', Validators.required],
      option3: ['', Validators.required],
      option4: ['', Validators.required],
      ans: ['', Validators.required],
      // difficulty: ['', Validators.required],
      examid: ['', Validators.required],
      imageName: [''] // Add the imageName control with an empty string value
    });
  }

  loadExams(): void {
    this.examService.getAllExams().subscribe((exams: any[]) => {
      this.allexams = exams;
    });
  }

  setDifficulty(marks:number, mybtn:string){
    this.difficulty = marks
  }

  onSubmit(): void {
    if (this.questionForm.valid) {
    

      const newQuestion = { 
        // questionid?:this.questionForm.value.question,
        question:this.questionForm.value.question,
        option1:this.questionForm.value.option1,
        option2:this.questionForm.value.option2,
        option3:this.questionForm.value.option3,
        option4:this.questionForm.value.option4,
        ans:this.questionForm.value.ans,
        // marks:this.questionForm.value.difficulty,
        marks:this.difficulty,
        exam:this.questionForm.value.examid,
        imageName: this.questionForm.value.imageName // Add imageName with an empty string value
      }
      

      this.questionService.addQuestion(newQuestion).subscribe(
        () => {
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'Question Added Succesfully!',
            icon: 'success',
            confirmButtonColor: "#091e5c",
            confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
          }).then(() => { 
            this.questionForm.reset();
            this.router.navigate(['/admin/question/details']);
          });
        },
        error => {
          console.error('Error adding question:', error);
        }
      );
      // Reset the form after submission
      this.questionForm.reset();
      this.difficulty = 0

    } else {
      // Handle form validation errors
      console.log('Form is invalid');
    }
  }
 


  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    if (files.length > 0) {
      this.fileToUpload = files.item(0); // Get the first file 
      
      this.questionForm.patchValue({ imageName: this.fileToUpload?.name });
    }
  }

}
