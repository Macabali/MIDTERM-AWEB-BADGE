import { Component } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, UpperCasePipe],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  name = 'JANE DOE';
  email = 'jane@example.com';
  message = 'Testing 1-2-3...';
  submitted = false;

  onSubmit() {
    this.submitted = true;
  }
}
