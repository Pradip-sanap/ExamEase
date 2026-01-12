import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Question } from '../../models/question';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  private baseUrl = 'http://localhost:8080/question'; // Base URL of your Java backend

  constructor(private http: HttpClient) { }

  addQuestion(question: Question): Observable<Question> {
    const examid = question.exam;
    question.exam = undefined
    console.log("In service:");
    console.log(question);
    
    
    return this.http.post<Question>(`${this.baseUrl}/addQuestion/${examid}`, question);
  }
  // addMultipleQuestions(examid:any, questionsList:Question[]): Observable<Question> { 
  //   return this.http.post<Question>(`${this.baseUrl}/addMultipleQuestions/${examid}`, questionsList);
  // }

  getAllQuestions(): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.baseUrl}/getAllQuestions`);
  }

  getAllQuestionsForLibrary(): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.baseUrl}/getAllQuestionsForLibrary`);
  }

  getQuestionById(qid:any): Observable<Question> {
    return this.http.get<Question>(`${this.baseUrl}/getQuestionById/${qid}`);
  }

  getQuestionsByExamid(examid: number): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.baseUrl}/getQuestionsByExamid/${examid}` );
  }
 

  deleteQuestionById(qid: number): Observable<string> {
    
    return this.http.delete<string>(`${this.baseUrl}/deleteQuestionById/${qid}`, {responseType:'text' as 'json'});
  }
}
