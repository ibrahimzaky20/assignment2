import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Pizza {
  constructor(private http: HttpClient) {}
  getPizza(): Observable<any> {
    return this.http.get('https://forkify-api.herokuapp.com/api/search?q=pizza');
  }
}
