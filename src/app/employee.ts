import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class Employee {
    http = inject(HttpClient);
    employees = [
        { id: 1, name: 'Vinodh', role: 'Developer' },
        { id: 2, name: 'Ram', role: 'Designer' },
        { id: 3, name: 'Krish', role: 'Tester' },
        { id: 4, name: 'Vinay', role: 'UI Developer' }
    ];
    getUsers() {
        return this.http.get('https://jsonplaceholder.typicode.com/users');
    }
}
