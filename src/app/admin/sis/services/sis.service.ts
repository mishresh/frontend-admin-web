import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StudentModel } from '../models/student.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SisService {
  constructor(private http: HttpClient) {}

  getStudents(params: any): Observable<StudentModel[]> {
    return this.http.get<StudentModel[]>('/api/v1/students', { params });
  }

  getStudent(id: string): Observable<StudentModel> {
    return this.http.get<StudentModel>(`/api/v1/students/${id}`);
  }

  createStudent(payload: Partial<StudentModel>) {
    return this.http.post('/api/v1/students', payload);
  }

  updateStudent(id: string, payload: Partial<StudentModel>) {
    return this.http.put(`/api/v1/students/${id}`, payload);
  }
}
