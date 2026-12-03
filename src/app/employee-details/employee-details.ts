import { Component, inject,OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Employee } from '../employee';

@Component({
  selector: 'app-employee-details',
  imports: [],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.scss'
})
export class EmployeeDetails implements OnInit{

  route = inject(ActivatedRoute);

  employeeId = this.route.snapshot.paramMap.get('id');

  empDetials = inject(Employee);
  data = this.empDetials.employees;
  findData:any= null;
  ngOnInit(){
    this.findData = this.data.find((emp) => {
      return emp.id === Number(this.employeeId);
    });
  }
}