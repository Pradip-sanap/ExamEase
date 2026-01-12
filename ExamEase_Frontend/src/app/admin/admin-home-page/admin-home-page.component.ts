import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router'; 
import { filter } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-home-page',
  templateUrl: './admin-home-page.component.html',
  styleUrl: './admin-home-page.component.css'
})
export class AdminHomePageComponent {

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((event: any) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateSidebarActiveStatus(event.url);
      });
  }

  isDropdownOpen: boolean = false;
  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  isSidebarOpen = false;
  toggleSidebar(event: Event) {
    event.preventDefault(); // Prevent default behavior (page reload)
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  
  ngOnInit(): void {
    this.initSidebarToggler();
  }

  // Method to update the active status of sidebar links based on the current URL
  updateSidebarActiveStatus(url: string): void {
    const links = document.querySelectorAll('.nav-item.nav-link');
    links.forEach((link) => {
      // Remove 'active' class from all links
      link.classList.remove('active');
      // Add 'active' class to the link matching the current URL
      if (link.getAttribute('routerlink') === url) {
        link.classList.add('active');
      }
    });
  }

  logout(): void {
    Swal.fire({
      title: '<strong>Success!</strong>',
      text: 'Admin Logged Out!',
      icon: 'success',
      showConfirmButton: false,
       timer: 900
    }).then(() => {
      sessionStorage.removeItem('currentUser');
      this.router.navigate(['/']);
    });
  }

  private initSidebarToggler(): void {
    const sidebarToggler = document.querySelector('.sidebar-toggler');
    if (sidebarToggler) {
      sidebarToggler.addEventListener('click', () => {
        const sidebar = document.querySelector('.sidebar');
        const content = document.querySelector('.content');
        if (sidebar && content) {
          sidebar.classList.toggle('open');
          content.classList.toggle('open');
        }
      });
    }
  }

}
