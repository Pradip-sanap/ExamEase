import { Component } from '@angular/core';
import { CodingQuestion } from '../../models/codingQuestion';
import { CodingTestCases } from '../../models/codingTestCase';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CodingTestService } from '../../service/coding-test.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-coding-question',
  templateUrl: './coding-question.component.html',
  styleUrl: './coding-question.component.css'
})
export class CodingQuestionComponent {
  index = 0;
  codingQuestions?: CodingQuestion;
  testCases: CodingTestCases[] = [];
  ediBuddy : FormGroup;
  output: string = '';


  constructor(private formBuilder: FormBuilder, private codingQuestionService: CodingTestService, private route: ActivatedRoute) {
    this.ediBuddy = this.formBuilder.group({
      code: ['', Validators.required],
      language: ['c', Validators.required],
      codingQuestion: [null]
    });
    this.setDefaultCode('c');
    this.ediBuddy.get('language')?.valueChanges.subscribe((value) => {
      this.setDefaultCode(value);
    });
   }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const examId = +params['examId'];
      this.loadCodingQuestionsByExamId(examId);
      this.loadTestCases(examId);
    });
  }

  loadCodingQuestionsByExamId(examId: number): void {
    this.codingQuestionService.getCodingQuestionById(examId)
      .subscribe(
       response => {
        this.codingQuestions = response;
        this.ediBuddy.patchValue({ codingQuestion: response });
       },
        error => {
          console.log('Error fetching coding questions:', error);
        }
      );
  }

  loadTestCases(examId: number): void {
    this.codingQuestionService.getTestCasesForQuestion(examId)
      .subscribe(
        testCases => {
          
          this.testCases = testCases.map(tc => ({ ...tc, passed: false }));
        },
        error => {
          console.log('Error fetching test cases:', error);
        }
      );
  }

  compileCode(): void {
    if (this.ediBuddy.invalid) {
     console.log("Invalid");
     
    }
    else{
      let formData = this.ediBuddy.value;
      this.codingQuestionService.compileCode(formData)
      .subscribe((response: any) => {
        console.log(response); // Check the structure of the response
  
        // Assuming response contains both test cases and actual output
        if (response && response.testCases && response.actualOutput) {
          this.testCases = response.testCases;
          response.actualOutput = response.actualOutput.replace(/ /g, "&nbsp;")
          .replace(/\n/g, "<br>")
          .replace(/\t/g, "&emsp;")
          .replace(/\r/g, "");
          this.output = response.actualOutput;
        } else {
          console.error("Invalid response format");
        }
      }, error => {
        console.error("Error compiling code:", error);
      });
    
    }
  }

  setDefaultCode(language: string): void {
    let defaultCode = '';
    switch (language) {
      case 'c':
        defaultCode = `#include <stdio.h>\n\nint main() {\n    printf("Hello, world!\\n");\n    return 0;\n}`;
        break;
      case 'cpp':
        defaultCode = `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, world!" << endl;\n    return 0;\n}`;
        break;
      case 'java':
        defaultCode = `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}`;
        break;
      default:
        break;
    }
    this.ediBuddy.get('code')?.setValue(defaultCode);
  }
}
