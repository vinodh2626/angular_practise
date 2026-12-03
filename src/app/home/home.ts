import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe, KeyValuePipe, NgClass, PercentPipe, SlicePipe } from '@angular/common';
import { Employee } from '../employee';

@Component({
  imports: [FormsModule, DatePipe, DecimalPipe, PercentPipe, SlicePipe,KeyValuePipe,NgClass],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  title = 'Frontend Developer';
  userName = 'Vinodh'
  course = 'Angular'
  company = 'Google'
  role = 'UI Developer'
  experience = 4
  isDisabled = false;
  sub() {
    this.isDisabled = !this.isDisabled;
  }
  changeName() {
    if (this.course == 'Angular') {
      this.course = 'JavaScript'
    } else {
      this.course = 'Angular'
    }
  }

  myName = "Vinodh"

  city = 'hyderabad';

  isLogin = false;
  buttonLog = 'login'

  log() {
    this.isLogin = !this.isLogin;

    if (this.buttonLog === 'login') {
      this.buttonLog = 'logout'
    } else {
      this.buttonLog = 'login'
    }
  }

  //employees = ['Vinodh', 'Ram', 'Vinay', 'Adhi'];

  employees = [
    { id: 1, name: 'Vinodh', role: 'UI Developer' },
    { id: 2, name: 'Ram', role: 'Angular Developer' },
    { id: 3, name: 'Vinay', role: 'Frontend Developer' }
  ];
  filter = '';

  get filterEmp() {
    return this.employees.filter((names) => {
      return names.name.toLowerCase().includes(this.filter.toLowerCase()) || names.role.toLowerCase().includes(this.filter.toLowerCase());
    });
  }
  clearSearch() {
    this.filter = "";
  }
  get clear() {
    return this.filter === '';
  }
  sortEmployees() {
    this.employees.sort((a, b) => {
      return b.name.localeCompare(a.name);
    });
  }
  employeeRole = 'Developer';
  today = new Date();
  price = 1250.5;
  progress = 0.45;

  fruits = ['Apple', 'Banana', 'Mango', 'Orange', 'Grapes'];

  student = {
    name: 'Ram',
    age: 22,
    course: 'Angular'
  };
  isLoggedIn = false;
  color = true;
  //emp : any[]=[];
  // constructor(private empService: Employee) {

  // this.emp = this.empService.employees;
  // }
  empService = inject(Employee);
  emp = this.empService.employees;
}
