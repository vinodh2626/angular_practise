import { Component } from '@angular/core';
import { Employee } from '../employee';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  emp: any[] = [];
  constructor(private empService: Employee) {

    this.emp = this.empService.employees;
  }
}
