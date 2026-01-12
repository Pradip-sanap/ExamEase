import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EdiBuddy } from '../models/edi-buddy';

@Injectable({
  providedIn: 'root'
})
export class EdiBuddyService {

   url: string = "http://localhost:8080/ediBuddy"

  constructor(private http:HttpClient) { }
  compileCode(edicode : EdiBuddy): Observable<string> {
    return this.http.post<string>(`${this.url}/compileCode`, edicode,{responseType: 'text' as 'json'});
  }
}
