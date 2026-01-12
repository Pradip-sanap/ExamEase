import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(private router: Router) { }
  logout(): void {
    Swal.fire({
      title: '<strong>Success!</strong>',
      text: 'User Logged Out!',
      icon: 'success',
      showConfirmButton: false,
       timer: 900
    }).then(() => {
      sessionStorage.removeItem('currentUser');
      this.router.navigate(['/']);
    });
  }
}
