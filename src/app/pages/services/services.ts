import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { DataService } from '../../services/data';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, TruncatePipe],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class Services {
  posts$!: Observable<any[]>;

  constructor(private dataService: DataService) {
    this.posts$ = this.dataService.getPosts();
  }

  onSearch(term: string) {
    console.log('Searching for:', term);
  }
}
