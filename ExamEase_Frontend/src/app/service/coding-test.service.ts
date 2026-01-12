import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CodingMock } from '../models/codingMock';
import { CodingQuestion } from '../models/codingQuestion';
import { MockDTO } from '../models/mock-dto';
import { CodingTestCases } from '../models/codingTestCase';

@Injectable({
  providedIn: 'root'
})
export class CodingTestService {
  codUrl : string = "http://localhost:8080/coding"
  constructor(private http:HttpClient) { }

  getAllCodingMocks(): Observable<CodingMock[]> {
    return this.http.get<CodingMock[]>(`${this.codUrl}/mock`);
  }

  getCodingQuestionById(questionId: number): Observable<CodingQuestion> {
    return this.http.get<CodingQuestion>(`${this.codUrl}/question/${questionId}`);
  }

  compileCode(edicode : MockDTO): Observable<any> {
    return this.http.post<any>(`${this.codUrl}/compileCode`, edicode);
  }

  getTestCasesForQuestion(questionId: number): Observable<CodingTestCases[]> {
    return this.http.get<CodingTestCases[]>(`${this.codUrl}/testCases/${questionId}`);
  }

}
