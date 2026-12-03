import { Component,inject } from '@angular/core';
import { Employee } from '../employee';

@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  empService = inject(Employee);

  users: any[] = [];

  isLoading = true;

  ngOnInit() {
  this.isLoading = true;

  this.empService.getUsers().subscribe({
    next: (data: any) => {
      this.users = data;
      console.log(data);
      this.isLoading = false;
    },
    error: (err) => {
      console.log(err);
      this.isLoading = false;
    }
  });
}
}
