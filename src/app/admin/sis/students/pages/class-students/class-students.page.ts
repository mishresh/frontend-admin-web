// src/app/admin/sis/students/pages/class-students/class-students.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map, Observable } from 'rxjs';
import { StudentService } from '../../../services/student.service';
import { StudentModel } from '../../../models/student.model';
@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'class-students-page',
  templateUrl: './class-students.page.html',
  styleUrls: ['./class-students.page.scss'],
})
export class ClassStudentsPage implements OnInit {
  classId = '';
  sectionId = '';
  students$!: Observable<StudentModel[]>;

  constructor(private studentService: StudentService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.classId = this.route.snapshot.paramMap.get('classId') ?? '';
    this.sectionId = this.route.snapshot.paramMap.get('sectionId') ?? '';

    this.students$ = this.studentService
      .list()
      .pipe(
        map((list) =>
          list.filter((s) => s.classId === this.classId && s.sectionId === this.sectionId)
        )
      );
  }
}
