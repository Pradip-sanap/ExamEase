import { Component } from '@angular/core';
import { ExamToUser } from '../../../models/examToUser';
import { User } from '../../../models/user';
import { Exam } from '../../../models/exam';
import { StudentService } from '../../../service/admin/student.service';
import { ExamService } from '../../../service/admin/exam.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-show-student',
  templateUrl: './show-student.component.html',
  styleUrl: './show-student.component.css'
})
export class ShowStudentComponent {

  allStudents: User[] = [];
  filteredStudents: User[] = [];
  searchText: string = '';


  exam!: any;

  selectedStudentIds: Set<any> = new Set<any>();
  allIds: string = '';
  allAssignStudents: any ;
  examid: any = undefined;

  constructor(
    private studentService: StudentService,
    private examService: ExamService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.examid = this.route.snapshot.paramMap.get('examid');
    this.examid = parseInt(this.examid);
    if (this.examid) {
      this.examService.getExamById(this.examid).subscribe((exam: Exam) => {
        this.exam = exam.examname;
      });
    }
    this.loadStudents();
    this.getAssignStudents(this.examid);
  }

  loadStudents() {
    this.studentService.getAllStudents().subscribe((user: User[]) => {
      this.allStudents = user;
      // this.filteredStudents = [...this.allStudents];
      this.filteredStudents = this.allStudents;
    });
  }

  searchStudents() {
    if (this.searchText.trim() === '') {
      this.filteredStudents = [...this.allStudents];
    } else {
      this.filteredStudents = this.allStudents.filter(student =>
        student.fullName.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  }

  

 

  addStudentToSelection(userId: any) {
    if (this.selectedStudentIds.has(userId)) {
      this.selectedStudentIds.delete(userId);
    } else {
      this.selectedStudentIds.add(userId);
    }
  }

  addStudentsToExam(eid: any) {
    this.selectedStudentIds.forEach((id) => {
      this.allIds += id + ',';
    });
    if (this.allIds.endsWith(',')) {
      this.allIds = this.allIds.slice(0, -1);
    }
    this.examService.saveStudentsToExam(this.allIds, eid).subscribe((mesg) => {
      Swal.fire({
        title: '<strong>Success!</strong>',
        text: 'Assessment sent to User!',
        icon: 'success',
        confirmButtonColor: "#091e5c",
        confirmButtonText: `<i class="fa fa-thumbs-up"></i> OKAY!`,
      }).then(() => { 
        this.router.navigate(['/admin/student/details']);
      });
    });
  }

  getAssignStudents(examid: any) {
    this.examService.getAssignStudents(examid).subscribe((obj: ExamToUser[]) => {
        this.allAssignStudents = obj;
      });
  }

  isStudentAssigned(studentId: any): boolean {
    if (Array.isArray(this.allAssignStudents)) {
      return this.allAssignStudents.some( (obj) => 
        obj.user.userId === studentId
      );
    }
    return false;  
  }

}
