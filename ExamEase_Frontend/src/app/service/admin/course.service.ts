import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Course } from '../../models/course';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private baseUrl = 'http://localhost:8080/course'; // Base URL of your Java backend

  allCourses:any

  constructor(private http: HttpClient) { }

  addCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(`${this.baseUrl}/addCourse`, course);
  }

  getAllCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/getAllCourses`);
  }

  getAllCoursesUsingLimit(start:number, end:number): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/getAllCoursesUsingLimit/${start}/${end}`);
  }


  getCourseById(cid: number): Observable<Course> {
    console.log("In backend get Course By id service"); 
    
    return this.http.get<Course>(`${this.baseUrl}/getCourseById/${cid}`);
  }

  
  updateCourseById(cid: any, course: Course): Observable<string> {
    return this.http.put<string>(`${this.baseUrl}/updateCourse/${cid}`, course, {responseType:'text' as 'json'});
  }

  deleteCourse(cid: number): Observable<void> {
    console.log("In backend delete service");
    
    return this.http.delete<void>(`${this.baseUrl}/deleteCourseById/${cid}`, {responseType:'text' as 'json'});
  }
}
