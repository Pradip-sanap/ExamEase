import { Component } from '@angular/core';
import { UserService } from '../../service/user.service';
import { NavigationEnd, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../models/user';
import Swal from 'sweetalert2';
declare let grecaptcha: any;

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css'
})
export class SignInComponent {
  signInForm: FormGroup;

  constructor(private formBuilder: FormBuilder,private userService: UserService , private router: Router) { 
    this.signInForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.pattern(/^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/)]],
      password: ['', [Validators.required, Validators.pattern('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$')]]
    });
  }

  ngOnInit(): void {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd && event.urlAfterRedirects === '/user/signIn') {
        window.location.reload();
      }
    });
  }

  signIn(){
    const response = grecaptcha.getResponse();
    if (response.length === 0) {
      // reCAPTCHA not verified
      Swal.fire({
        title: '<strong>Error!</strong>',
        html: '<b>Please verify that you are not a robot!</b>',
        icon: 'error',
        confirmButtonColor: "#091e5c",
        confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`
      });
    }else{
    if (this.signInForm.valid){
      let formData = this.signInForm.value;
      if (formData.email === 'admin@gmail.com' && formData.password === 'Admin@123') {
        let currentUser = {
          fullName : "admin",
          username : "admin",
          email: "admin@gmail.com",
          phone : 8745965412
        };
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        this.router.navigate(['/admin']);
        return;
      }
      this.userService.signIn(formData).subscribe(
        (response: User) => {
          let currentUser = {
            userId: response.userId,
            fullName : response.fullName,
            username : response.username,
            email: response.email,
            phone : response.phone
          };
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'User Signed Up Succesfully!',
            icon: 'success',
            showConfirmButton: false,
             timer: 500
          }).then(() => {
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
            this.router.navigate(['/user/userDashboard']);
            this.signInForm.reset();
          });
        },
        (error) => {
          if (error.status === 401 || error.status === 500) {
            Swal.fire({
              title: '<strong>Error!</strong>',
              html: '<b>Invalid Credentials!</b>',
              icon: 'error',
              confirmButtonColor: "#091e5c",
              confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
            }).then(() => {
              this.signInForm.reset();
              this.signInForm.get('email')!.setErrors({ 'invalid': true });
            });
            
          }
        }
      );
    }
  }
  }
}
