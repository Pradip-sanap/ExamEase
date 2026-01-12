import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { BehaviorSubject, Observable } from 'rxjs';
import { ResultDTO } from '../user/exams/questions/questions.component';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  url: string = "http://localhost:8080/user";
  resulturl: string = "http://localhost:8080/result";
  constructor(private http: HttpClient) { }

  saveUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.url}/saveUser`, user);
  }

  signIn(user: User): Observable<User> {
    return this.http.post<User>(`${this.url}/loggedin`, user, { responseType: 'json' });
  }

  forgotPassword(email: string): Observable<string> {
    return this.http.post<string>(`${this.url}/forgotPassword?email=${email}`, {}, { responseType: 'text' as 'json' });
  }

  resetPassword(email: string, token: string, newPassword: string) {
    return this.http.post(`${this.url}/resetPassword?email=${email}&token=${token}&newPassword=${newPassword}`, {});
  }

  updateUser(userData: any): Observable<string> {
    return this.http.post<string>(`${this.url}/updateUser`, userData, { responseType: 'text' as 'json' });
  }

  getUserData(userId: number): Observable<Object> {
    return this.http.get<Object>(`${this.url}/userData/${userId}`);
  }

  getGraphData(userId: number): Observable<Object> {
    return this.http.get<Object>(`${this.url}/userGraphData/${userId}`);
  }
  submitExam(resultDTO: ResultDTO): Observable<string> {
    return this.http.post<string>(`${this.resulturl}/submitExam`, resultDTO, { responseType: 'text' as 'json' });
  }
  addFeedback(feedbackData: any): Observable<any> {
    return this.http.post(`${this.url}/addFeedback`, feedbackData);
  }

  activeBreadcrumb$ = new BehaviorSubject<string>('Enter the test');
  setActiveBreadcrumb(breadcrumb: string) {
    this.activeBreadcrumb$.next(breadcrumb);
  }

}
