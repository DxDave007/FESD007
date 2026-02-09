import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnlineCourseClass, courseMockup } from '../../classes/onlinecourse-class';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home{
  
  courses: OnlineCourseClass[] = courseMockup; 
}