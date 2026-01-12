import { Component, AfterViewInit, ChangeDetectorRef, Renderer2, ElementRef, ViewChild} from '@angular/core';
import { Subject, Subscription, filter, fromEvent, pairwise, switchMap,  takeUntil } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; // Import necessary form-related modules
import { Router } from '@angular/router'; // Import Router module
import { Course ,CourseService } from '../../service/course.service';

@Component({
  selector: 'app-learn',
  templateUrl: './learn.component.html',
  styleUrl: './learn.component.css'
})
export class LearnComponent implements AfterViewInit {

  @ViewChild('closeButton') closeButton!: ElementRef;


  formData: any = {}; // Define formData property
  pythonCourses: Course[] = [];
  javaCourses: Course[] = [];
  NetCourses: Course[] = [];
  searchResults: Course[] = [];
  courseForm!: FormGroup; 
  private scrollInterval: any;
  private destroy$ = new Subject<void>();
  private subscription: Subscription = new Subscription();

  public isClick = false; // Track click state
  
  ngOnInit(): void {
    this.initializeForm();
  }

 
  
  ngOnDestroy(): void {
    this.destroy$.next(); 
    this.destroy$.complete(); 
    this.subscription.unsubscribe();
  }
  
  constructor(private courseService: CourseService, private renderer: Renderer2, private elementRef: ElementRef, private cdr: ChangeDetectorRef,private formBuilder: FormBuilder, private router: Router) {}

  ngAfterViewInit(): void {
    this.fetchPythonCourses();
    this.fetchJavaCourses();
    this.fetchNetCourses();
  }

initializeForm(): void {
  this.courseForm = this.formBuilder.group({
    name: ['', Validators.required], // Set up form controls with validators
    instructor: ['', [Validators.required, Validators.pattern('^[A-Za-z]+ [A-Za-z]+$')]], // Full name validation
    topic: ['', Validators.required],
    url: ['', [Validators.required, Validators.pattern('^(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})([/\\w .-]*)*/?$')]], // URL validation
    rating: ['1', [Validators.required, Validators.min(1), Validators.max(5)]] // Rating validation
  });
}
scrollToSection() {
  const sectionContainer = this.elementRef.nativeElement.querySelector('.section-container');
  if (sectionContainer) {
    sectionContainer.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    sectionContainer.classList.add('mt-50'); 
  }
}

  saveChanges(): void {
    
    if (this.courseForm.valid) {
      const formData = this.courseForm.value; // Access form value directly
       // Determine the URL based on the selected topic
    let imageUrl  = '';
    switch (formData.topic) {
      case 'Python':
        imageUrl  = 'https://miro.medium.com/v2/resize:fit:1100/format:webp/1*SSutxOFoBUaUmgeNWAPeBA.jpeg';
        break;
      case 'Java':
        imageUrl  = 'https://www.gcreddy.com/wp-content/uploads/2021/05/Java-Programming-Language.png';
        break;
      case 'Dot Net':
        imageUrl  = 'https://media.licdn.com/dms/image/D5612AQGL3gopy49EHw/article-cover_image-shrink_600_2000/0/1685205191090?e=2147483647&v=beta&t=mwYkt-4IQEpedBf6g_gXIVMGtsNtzFFfGigzO4WWhkY';
        break;
      default:
        break;
    }
    
    // Add the URL to the formData object
    formData.imageUrl  = imageUrl ;
      this.courseService.addCourse(formData).subscribe((res) => {
        console.log(res);
        this.closeButton.nativeElement.click();
        this.fetchPythonCourses();
        this.fetchJavaCourses();
        this.fetchNetCourses();
      })
      // Your code to submit the form data to the service
      console.log('Form data:', formData);
    } else {
      console.error('Form is invalid. Please fill in all required fields.');
    }
  }



  
  fetchPythonCourses() {
    this.courseService.getPythonCourses()
      .subscribe(courses => {
        this.pythonCourses = courses;
        this.cdr.detectChanges(); // Manually trigger change detection
      });
  }

  fetchJavaCourses() {
    this.courseService.getJavaCourses()
      .subscribe(courses => {
        this.javaCourses = courses;
        this.cdr.detectChanges(); // Manually trigger change detection
      });
  }

  fetchNetCourses() {
    this.courseService.getNetCourses()
      .subscribe(courses => {
        this.NetCourses = courses;
        this.cdr.detectChanges(); // Manually trigger change detection
      });
  }



  scrollLeft(container: ElementRef) {
    const scrollContainer = container.nativeElement.querySelector('.card_scroll_container');
    scrollContainer.scrollLeft -= 300;
  }

  scrollRight(container: ElementRef) {
    const scrollContainer = container.nativeElement.querySelector('.card_scroll_container');
    scrollContainer.scrollLeft += 300;
  }

  openLinkInNewTab(link: string) {
    console.log(link);
    window.open(link, '_blank');
  }

  getRatingArray(rating: number): number[] {
    return Array.from({ length: rating }, (_, index) => index + 1);
  }
  
  search(query: string) {
    if (!query.trim()) {
      this.searchResults = []; // Clear search results if query is empty
      return;
    }

    // Filter courses based on query
    this.searchResults = [...this.pythonCourses, ...this.javaCourses, ...this.NetCourses].filter(course =>
      course.name.toLowerCase().includes(query.toLowerCase()) ||
      course.instructor.toLowerCase().includes(query.toLowerCase()) ||
      course.topic.toLowerCase().includes(query.toLowerCase())
    );
  }

  startScroll(containerSelector: string, isScrollingLeft: boolean = true) {
    const scrollContainer = document.querySelector(containerSelector + ' .card_scroll_container');
    if (scrollContainer) {
      this.scrollInterval = setInterval(() => {
        const scrollAmount = isScrollingLeft ? -5 : 5; // Adjust scroll amount as needed
        scrollContainer.scrollLeft += scrollAmount;
      }, 5); // Adjust interval as needed
    }
  }
  
  logout(): void {
    // Clear session storage
    sessionStorage.removeItem('currentUser');
    // Navigate to index page
    this.router.navigate(['/']);
  }

  stopScroll() {
    clearInterval(this.scrollInterval);
    this.isClick = false; // Set click state to false
  }

  startCardScroll(event: MouseEvent, containerSelector: string) {

    const scrollContainer = document.querySelector(containerSelector + ' .card_scroll_container');

    if (scrollContainer) {
      const mouseDown$ = fromEvent<MouseEvent>(<HTMLElement>event.target, 'mousedown');
      const mouseMove$ = fromEvent<MouseEvent>(document, 'mousemove');
      const mouseUp$ = fromEvent<MouseEvent>(document, 'mouseup');

      mouseDown$.pipe(
        switchMap((start) => {
          start.preventDefault();
          const scrollLeft = scrollContainer.scrollLeft;
          let isClick = true;

          return mouseMove$.pipe(
            pairwise(),
            filter(() => isClick), // Only proceed if it's a click event
            takeUntil(mouseUp$),
            switchMap(([prev, curr]: [MouseEvent, MouseEvent]) => {
              const deltaX = (prev.clientX - curr.clientX) * 30;
              scrollContainer.scrollLeft = scrollLeft + deltaX;
              isClick = false; // Mouse moved, so it's not a click event
              return [];
            }),
            takeUntil(this.destroy$) // Stop the stream when destroy$ emits
          );
        })
      ).subscribe();
    }
  }
}
