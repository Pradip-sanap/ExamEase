import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../service/user.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {
  signUpForm: FormGroup;

  constructor(private formBuilder: FormBuilder,private userService: UserService,private router : Router) {
    this.signUpForm = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z]+ [a-zA-Z]+$/)]],
      username: ['', [Validators.required, Validators.pattern('[a-zA-Z ]{2,}')]],
      email: ['', [Validators.required, Validators.pattern(/^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/)]],
      phone: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
      password: ['', [Validators.required, Validators.pattern('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$')]]
    });
  }

  onSubmit() {
    if (this.signUpForm.valid) {
      const userData = new User(
        this.signUpForm.value.fullName,
        this.signUpForm.value.username,
        this.signUpForm.value.email,
        this.signUpForm.value.phone,
        this.signUpForm.value.password,
      );
      
      this.userService.saveUser(userData).subscribe(
        (response) => {
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'User Signed Up Succesfully!',
            icon: 'success',
            showConfirmButton: false,
             timer: 1700
          }).then(() => {
              this.router.navigate(['/user/signIn']);
              this.signUpForm.reset();
          });
        },
        (error) => {
            if (error.status === 400) {
              Swal.fire({
              title: '<strong>Error!</strong>',
              html: '<b>Invalid Credentials!</b>',
              icon: 'error',
              confirmButtonColor: "#091e5c",
              confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
            }).then(() => {
                    this.signUpForm.reset();
                    this.signUpForm.get('email')!.setErrors({ 'emailExists': true });
            });
            }
        }
    );
    }
  }
}
