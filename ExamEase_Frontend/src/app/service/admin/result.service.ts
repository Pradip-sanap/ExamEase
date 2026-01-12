import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Result } from '../../models/result';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResultService {

  
  private baseUrl = 'http://localhost:8080/result'; // Base URL of your Java backend

  constructor(private http: HttpClient) { }

  

  getAllStudents(): Observable<Result[]> {
    return this.http.get<Result[]>(`${this.baseUrl}/getAllResult`);
  }

  
  getAllResultByExamId(examid:number): Observable<Result[]> {
    return this.http.get<Result[]>(`${this.baseUrl}/getAllResultByExamId/${examid}`);
  }

  downloadResultsByExamId(examid: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/getAllResultByExamId/${examid}`);
  }
}
