import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Exam } from '../../models/exam';
import { HttpClient } from '@angular/common/http';
import { ExamToUser } from '../../models/examToUser';

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  private baseUrl = 'http://localhost:8080/exam'; // Base URL of your Java backend

  constructor(private http: HttpClient) { }

  addExam(exam: Exam): Observable<Exam> {
    const courseid = exam.course;
    exam.course = undefined
    return this.http.post<Exam>(`${this.baseUrl}/addExam/${courseid}`, exam);
  }

  getAllExams(): Observable<Exam[]> {
    return this.http.get<Exam[]>(`${this.baseUrl}/getAllExams`);
  }

  getExamById(eid: number): Observable<any> { 
    return this.http.get<any>(`${this.baseUrl}/getExamById/${eid}`);
  }

  getExamByCourseId(cid: any): Observable<Exam[]> {
    
    return this.http.get<Exam[]>(`${this.baseUrl}/getExamByCourseId/${cid}`);
  }

  updateExam(eid: any, exam: Exam): Observable<Exam> {
    return this.http.put<Exam>(`${this.baseUrl}/updateExam/${eid}`, exam,{responseType:'text' as 'json'});
  }

  deleteExamById(eid: number): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/deleteExamById/${eid}`, {responseType:'text' as 'json'});
  }

  saveStudentsToExam(allIds: string, examid:any): Observable<string> {
    return this.http.get<string>(`${this.baseUrl}/saveStudentToExam/${allIds}/${examid}`, {responseType:'text' as 'json'});
  }

  getAssignStudents( examid:any): Observable<ExamToUser[]> {   
    return this.http.get<ExamToUser[]>(`${this.baseUrl}/getAssignStudents/${examid}`);
  }
  getAllAssignStudents(): Observable<ExamToUser[]> {     
    return this.http.get<ExamToUser[]>(`${this.baseUrl}/getAllAssignStudents`);
  }
}
