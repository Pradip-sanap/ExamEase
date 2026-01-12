import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EdiBuddyService } from '../../service/edi-buddy.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edi-buddy',
  templateUrl: './edi-buddy.component.html',
  styleUrl: './edi-buddy.component.css'
})
export class EdiBuddyComponent {
  ediBuddy : FormGroup;
  output: string = '';

  constructor(private formBuilder: FormBuilder, private ediBuddyService: EdiBuddyService) {
    this.ediBuddy = this.formBuilder.group({
      code: ['', Validators.required],
      language: ['c', Validators.required]
    });
    this.setDefaultCode('c');
    this.ediBuddy.get('language')?.valueChanges.subscribe((value) => {
      this.setDefaultCode(value);
    });
   }

  compileCode(): void {
    if (this.ediBuddy.invalid) {
      Swal.fire({
        title: '<strong>Error!</strong>',
        html: '<b>Please provide Input!</b>',
        icon: 'error',
        confirmButtonColor: "#091e5c",
        confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
      }).then(() => {
              this.ediBuddy.reset();
      });
    }
    else{
      let formData = this.ediBuddy.value;
      this.ediBuddyService.compileCode(formData)
        .subscribe((output: string) => {
          output = output.replace(/ /g, "&nbsp;")
          .replace(/\n/g, "<br>")
          .replace(/\t/g, "&emsp;")
          .replace(/\r/g, "");
          this.output = output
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
      case 'python':
        defaultCode = `print("Hello, world!")`;
        break;
      default:
        break;
    }
    this.ediBuddy.get('code')?.setValue(defaultCode);
  }
}
