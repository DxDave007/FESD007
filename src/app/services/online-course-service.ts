import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { courseMockup } from '../classes/onlinecourse-class';    

@Injectable({
  providedIn: 'root',
})
export class OnlineCourseService {
  
  public getAll(): Observable<any> {
    return of(courseMockup);

  }
}
