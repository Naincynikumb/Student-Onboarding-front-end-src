import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://localhost:3000/graphql';

  constructor(private http: HttpClient) {}

  getStudents() {
    const query = {
      query: `
        query {
          students {
            id
            name
            email
            phone
            course
          }
        }
      `
    };
    return this.http.post<any>(this.apiUrl, query);
  }

  createStudent(input: any) {
  const cleanInput = { ...input };
  delete cleanInput.id;   

  const body = {
    query: `
      mutation CreateStudent($input: CreateStudentInput!) {
        createStudent(input: $input) {
          id
          name
          email
          phone
          course
        }
      }
    `,
    variables: { input: cleanInput }
  };

  return this.http.post("http://localhost:3000/graphql", body);
}


  // createStudent(student: any) {
  //   console.log(student);
    
  //   const mutation = {
  //     query: `
  //       mutation {
  //         createStudent(input: {
  //           name: "${student.name}",
  //           email: "${student.email}",
  //           phone: "${student.phone}",
  //           course: "${student.course}"
  //         }) {
  //           id
  //           name
  //           email
  //           phone
  //           course
  //         }
  //       }
  //     `
  //   };
  //   return this.http.post<any>(this.apiUrl, mutation);
  // }

  updateStudent(student: any) {
    const mutation = {
      query: `
        mutation {
          updateStudent(input: {
            id: ${student.id},
            name: "${student.name}",
            email: "${student.email}",
            phone: "${student.phone}",
            course: "${student.course}"
          }) {
            id
            name
            email
            phone
            course
          }
        }
      `
    };
    return this.http.post<any>(this.apiUrl, mutation);
  }

  // deleteStudent(id: number) {
  //   const mutation = {
  //     query: `
  //       mutation {
  //         deleteStudent(id: ${id}) {
  //           id
  //         }
  //       }
  //     `
  //   };
  //   return this.http.post<any>(this.apiUrl, mutation);
  // }
  deleteStudent(id: number) {
  const body = {
    query: `
      mutation DeleteStudent($id: Float!) {
        deleteStudent(id: $id) {
          id
        }
      }
    `,
    variables: { id }
  };

  return this.http.post<any>(this.apiUrl, body);
}

}
