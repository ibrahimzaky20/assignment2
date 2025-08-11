import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Pasta {
  constructor(private http:HttpClient) { }
  getPasta():Observable<any> {
    return this.http.get('https://forkify-api.herokuapp.com/api/search?q=pasta');
  }
  
}
