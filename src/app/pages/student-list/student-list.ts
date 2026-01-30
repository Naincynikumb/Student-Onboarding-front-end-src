import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { StudentService } from "../../services/student";

@Component({
  selector: "app-student-list",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./student-list.html",
})
export class StudentList implements OnInit {
  students: any[] = [];
  filteredStudents: any[] = [];

  loading = false;

  searchText: string = "";

  page = 1;
  pageSize = 5;

  form = {
    name: "",
    email: "",
    phone: "",
    course: "",
  };

  editMode = false;

  constructor(private api: StudentService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadStudents();
  }

  //   loadStudents() {
  //   this.api.getStudents().subscribe((res) => {
  //     this.students = res.data.students;
  //     this.applyFilters();
  //   });
  // }

  loadStudents() {
    this.api.getStudents().subscribe(res => {
      const list = res?.data?.students ?? [];

      this.students = list.map((s: any) => ({
        ...s,
        id: Number(s.id)
      }));

      this.applyFilters();
      this.cdr.detectChanges();

    });
  }

  applyFilters() {
    const query = this.searchText.trim().toLowerCase();

    if (!query) {
      
      this.filteredStudents = [...this.students];
    } else {
      this.filteredStudents = this.students.filter(s =>
        (s.name || "").toLowerCase().includes(query) ||
        (s.email || "").toLowerCase().includes(query)
      );
    }

    this.page = 1;
  }
  get paginatedStudents() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredStudents.slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.page * this.pageSize < this.filteredStudents.length) {
      this.page++;
    }
  }

  prevPage() {
    if (this.page > 1) this.page--;
  }

  //  save() {
  //   if (this.editMode) {
  //     this.api.updateStudent(this.form).subscribe(() => {
  //       // this.loadStudents();
  //       // this.resetForm();
  //     });
  //   } else {

  //     this.api.createStudent(this.form).subscribe(() => {
  //       // this.loadStudents();
  //       // this.resetForm();
  //     });
  //   }
  // }

  save() {
    if (this.editMode) {
      this.api.updateStudent(this.form).subscribe((res) => {

        const updated = res.data.updateStudent;
        updated.id = Number(updated.id);

        this.students = this.students.map(s =>
          s.id === updated.id ? { ...s, ...updated } : s
        );

        this.filteredStudents = this.filteredStudents.map(s =>
          s.id === updated.id ? { ...s, ...updated } : s
        );

        this.cdr.detectChanges();

        this.resetForm();
      });
    } else {
      this.api.createStudent(this.form).subscribe(() => {
        this.loadStudents();
        this.resetForm();
      });
    }
  }



  // delete(id: number) {
  //   this.api.deleteStudent(id).subscribe(() => {
  //     this.loadStudents();     
  //   });
  // }

  delete(id: number) {
    id = Number(id);

    this.api.deleteStudent(id).subscribe(() => {

      this.students = this.students.filter(s => Number(s.id) !== Number(id));
      this.filteredStudents = this.filteredStudents.filter(s => Number(s.id) !== Number(id));

      if ((this.page - 1) * this.pageSize >= this.filteredStudents.length) {
        this.page = Math.max(1, this.page - 1);
      }

      this.cdr.detectChanges();
    });
  }

  edit(s: any) {
    this.editMode = true;
    this.form = { ...s };
  }


  //   delete(id: number) {
  //   this.api.deleteStudent(id).subscribe(() => {
  //     // this.loadStudents();
  //   });
  // }


  resetForm() {
    this.form = {
      name: "",
      email: "",
      phone: "",
      course: "",
    };
    this.editMode = false;
  }
}
