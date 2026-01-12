import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../service/user.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['../sign-up/sign-up.component.css']
})
export class ForgotPasswordComponent {
  forgotPasswordForm: FormGroup;

  constructor(private formBuilder: FormBuilder, private userService: UserService, private router: Router) {
    this.forgotPasswordForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.pattern(/^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/)]],
    });
  }

  forgetPassword() {
    if (this.forgotPasswordForm.valid) {
      let email = this.forgotPasswordForm.value.email;
      this.userService.forgotPassword(email).subscribe(
        response => {
          // Check if the response contains the string "Email Found"
          if (response === "Email Found") {
            Swal.fire({
              title: '<strong>Success!</strong>',
              text: 'OTP Sent Successfully to Email',
              icon: 'success',
              confirmButtonColor: "#091e5c",
              confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
            }).then(() => {
              this.router.navigate(['/user/resetPassword',email]);
            });
          } else {
            // Handle unexpected response
            console.error('Unexpected response:', response);
          }
        },
        error => {
          if (error.status === 400) {
            Swal.fire({
              title: '<strong>Error!</strong>',
              html: '<b>Email Not Found!</b>',
              icon: 'error',
              confirmButtonColor: "#091e5c",
              confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
            }).then(() => {
              this.forgotPasswordForm.reset();
            });
          }
        }
      );
    }
  }
}
