import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class DataService {
  private posts$!: Observable<any[]>;

  constructor(private http: HttpClient) {}

  getPosts(): Observable<any[]> {
    if (!this.posts$) {
      this.posts$ = this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
        .pipe(shareReplay(1));
    }
    return this.posts$;
  }
}
