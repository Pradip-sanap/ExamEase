import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { UserService } from '../../service/user.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent implements OnInit {
  feedbackForm: FormGroup;

  constructor(private formBuilder: FormBuilder, private feedbackService: UserService, private router: Router) {
    this.feedbackForm = this.formBuilder.group({
      clarity_of_questions: ['', [Validators.required]],
      test_interface: ['', [Validators.required]],
      code_editor: ['', [Validators.required]],
      skill_assessment: ['', [Validators.required]],
      comments: ['', [Validators.required, this.textareaContentValidator()]] // Add the custom validator here
    });

    // Set optional validators for subsequent radio inputs
    this.setOptionalValidators();
  }
  ngOnInit(): void {
    this.disableBackButton();
  }

  isFormValid(): boolean {
    return this.feedbackForm.valid;
  }


  // Function to set optional validators for subsequent radio inputs
  setOptionalValidators() {
    ['clarity_of_questions', 'test_interface', 'code_editor', 'skill_assessment'].forEach(controlName => {
      const control = this.feedbackForm.get(controlName);
      if (control) {
        control.valueChanges.subscribe(() => {
          const controlsToUpdate = Object.keys(this.feedbackForm.controls)
            .filter(key => key.startsWith(controlName))
            .slice(1); // Exclude the first control
          controlsToUpdate.forEach(controlKey => {
            const controlToUpdate = this.feedbackForm.get(controlKey);
            if (controlToUpdate) {
              controlToUpdate.clearValidators();
              controlToUpdate.updateValueAndValidity();
            }
          });
        });
      }
    });
  }
  textareaContentValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const value = control.value as string;
      // Check if value is null or undefined before calling trim
      if (value == null || value.trim().length === 0 || !/[a-zA-Z0-9!@#$%^&*()-_=+{};:'",.<>?/|\\[\]`~]/.test(value)) {
        return { 'invalidContent': true };
      }
      return null;
    };
  }


  submitFeedback(): void {
    if (this.feedbackForm.valid) {

      const feedbackData = this.feedbackForm.value;

      // Convert string ratings to integers
      feedbackData.clarity_of_questions = +feedbackData.clarity_of_questions;
      feedbackData.test_interface = +feedbackData.test_interface;
      feedbackData.code_editor = +feedbackData.code_editor;
      feedbackData.skill_assessment = +feedbackData.skill_assessment;

      console.log(feedbackData);

      this.feedbackService.addFeedback(feedbackData).subscribe({
        next: () => {
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'Feedback Submitted!',
            icon: 'success',
            showConfirmButton: false,
            timer: 950
          }).then(() => {
            this.feedbackForm.reset();
            this.router.navigate(['/user/userDashboard']);
          });
        },
        error: error => {
          console.error('Error submitting feedback:', error);
        }
      });
    }
    else {
      alert('All inputs are mandatory. Please fill out all required fields before submitting.');
    }
  }
  disableBackButton(): void {
    history.pushState(null, '', window.location.href);
    window.onpopstate = function () {
      history.go(1);
    };
  }

}
