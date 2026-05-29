import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RecordService {
  private api = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getRecords(delay: number = 2000) {
    return this.http.get(`${this.api}/records?delay=${delay}`);
  }
}