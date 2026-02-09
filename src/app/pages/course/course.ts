import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnlineCourseClass, courseMockup } from '../../classes/onlinecourse-class';
import id from '@angular/common/locales/extra/id';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course.html',
  styleUrl: './course.css'
})
export class Course{
// ดึงข้อมูลเริ่มต้น 5 รายการ
  allCourses: OnlineCourseClass[] = [...courseMockup]; 

  // สร้าง Object สำหรับผูกกับฟอร์มหน้าจอ
  courseInput: OnlineCourseClass = {
    courseId: undefined,
    title: '',
    description: '',
    duration: undefined,
    lecturer: '',
    category: 'Basic',
    promote: false,
    courseImage: 'https://dummyimage.com/600x400/000/fff&text=New+Course' // ใส่รูปเริ่มต้นไว้
  };

  // 3.6.1 ฟังก์ชันเพิ่มข้อมูล (Add)
  addCourse() {
    if (this.courseInput.courseId && this.courseInput.title) {
      // ใช้ Spread Operator เพื่อ Copy ค่าจากฟอร์มลงใน Array
      this.allCourses.push({ ...this.courseInput });
      
      // ล้างค่าในฟอร์มเพื่อให้พร้อมกรอกรายการถัดไป
      this.resetForm();
      alert('เพิ่มข้อมูลสำเร็จ!');
    } else {
      alert('กรุณากรอก Course ID และ Title');
    }
  }

  resetForm() {
    this.courseInput = {
      courseId: undefined, title: '', description: '', duration: undefined,
      lecturer: '', category: 'Basic', promote: false,
      courseImage: 'https://dummyimage.com/600x400/000/fff&text=New+Course'
    };
  }

  // 3.6.4 ฟังก์ชันลบข้อมูล
  deleteCourse(id: number | undefined) {
    if (id !== undefined) {
      this.allCourses = this.allCourses.filter(c => c.courseId !== id);
    }
  }
}