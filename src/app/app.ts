import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentList } from './pages/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StudentList],
  template: `<app-student-list></app-student-list>`,
})
export class AppComponent {}
