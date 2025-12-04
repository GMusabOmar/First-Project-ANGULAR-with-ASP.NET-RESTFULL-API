import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Item {
  id?: number;
  name: string;
}
@Injectable({
  providedIn: 'root',
})
export class ItemsService {
  constructor(private http: HttpClient) {}
  private apiUrl: string = 'http://localhost:5018/api/Items'; // http not https
  getAll(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl);
  }
  add(item: Item): Observable<Item> {
    return this.http.post<Item>(this.apiUrl, item);
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
