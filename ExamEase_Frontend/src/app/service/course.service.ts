import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Course {
  name: string;
  instructor: string;
  imageUrl: string;
  rating: number;
  url: string;
  topic: string
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  url: string = "http://localhost:8080/learn"
  constructor(private http: HttpClient) { }
  
  addCourse(courseData: any): Observable<any> {
    return this.http.post<any>(`${this.url}/addCourse`, courseData);
  }

  getPythonCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.url}/pythonCourses`)
  }

  getJavaCourses(): Observable<Course[]> {
    // Simulate fetching Java courses from a backend API
    return this.http.get<Course[]>(`${this.url}/javaCourses`)
  }

  getNetCourses(): Observable<Course[]>{
    return this.http.get<Course[]>(`${this.url}/dotnetCourses`)
  }
}
