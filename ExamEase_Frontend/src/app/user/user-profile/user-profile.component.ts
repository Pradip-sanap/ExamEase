import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { UserService } from '../../service/user.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  profileForm: FormGroup;

  constructor(private formBuilder: FormBuilder, private http: HttpClient, private userService : UserService) { 
    let currentUser = JSON.parse(sessionStorage.getItem('currentUser')!);
    this.profileForm = this.formBuilder.group({
      fullName: [currentUser.fullName || '', [Validators.required, Validators.pattern(/^[a-zA-Z]+ [a-zA-Z]+$/)]],
      username: [currentUser.username || '', [Validators.required, Validators.pattern('[a-zA-Z ]{2,}')]],
      email: [currentUser.email || '', [Validators.required, Validators.pattern(/^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/)]],
      phone: [currentUser.phone || '', [Validators.required, Validators.pattern('[0-9]{10}')]],
    });
  }

  updateProfile(){
    if (this.profileForm.invalid) {
      Swal.fire({
        title: '<strong>Error!</strong>',
        html: '<b>Something went Wrong!</b>',
        icon: 'error',
        confirmButtonColor: "#091e5c",
        confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
      }).then(() => {
      });
    }else{
      this.userService.updateUser(this.profileForm.value)
      .subscribe(
        response => {
          Swal.fire({
            title: '<strong>Success!</strong>',
            text: 'Profile Updated Successfully!',
            icon: 'success',
            confirmButtonColor: "#091e5c",
            confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
          }).then(() => {
            sessionStorage.setItem('currentUser', JSON.stringify(this.profileForm.value));
          });
        },
        error => {
          // Handle error response
          console.error('Error updating profile', error);
        }
      );
    
    }
  } 
}
