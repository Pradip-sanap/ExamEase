import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../service/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: '../sign-up/sign-up.component.css'
})
export class ResetPasswordComponent {
  resetForm: FormGroup;
  email: string = "";

  constructor(private formBuilder: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
    ) 
    {
      this.route.paramMap.subscribe(params => {
        this.email = params.get('email') ?? '';
      });
    this.resetForm = this.formBuilder.group({  
    newPassword: ['', [Validators.required, Validators.pattern('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$')]],
    token: ['', [Validators.required]],
    });
    
}


resetPassword(){
  if (this.resetForm.valid) {
    let newPassword = this.resetForm.value.newPassword;
    let token = this.resetForm.value.token;
    this.userService.resetPassword(this.email, token, newPassword).subscribe(
      () => {
        Swal.fire({
          title: '<strong>Success!</strong>',
          text: 'Password Reset Successful!',
          icon: 'success',
          confirmButtonColor: "#091e5c",
          confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
        }).then(() => {
          this.router.navigate(['/user/signIn']);
        });
        
      },
      error => {
        if (error.status === 400) {
          Swal.fire({
            title: '<strong>Error!</strong>',
            html: '<b>Invalid OTP!</b>',
            icon: 'error',
            confirmButtonColor: "#091e5c",
            confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
          }).then(() => {
            this.resetForm.reset();
          });
        }
      }
    );
  }
}
}
