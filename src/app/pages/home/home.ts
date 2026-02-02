import { Component } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { DataService } from '../../services/data';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, UpperCasePipe, TruncatePipe],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  latestPosts$!: Observable<any[]>;

  constructor(private dataService: DataService) {
    this.latestPosts$ = this.dataService.getPosts().pipe(
      map(posts => posts.slice(0, 5))
    );
  }
}
