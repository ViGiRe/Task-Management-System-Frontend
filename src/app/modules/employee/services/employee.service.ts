import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from 'src/app/auth/services/storage/storage.service';

const BASE_URL ="http://localhost:8081/";

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient){}

  getEmployeeTasksById():Observable<any>{
      return this.http.get(BASE_URL + "api/employee/tasks", {
        headers:this.createAuthorizationHeader()
      })
    }

   updateTask(id:number,status:string):Observable<any>{
      return this.http.get(BASE_URL + `api/employee/task/${id}/${status}`, {
        headers:this.createAuthorizationHeader()
      })
    }

     getTaskById(id : number):Observable<any>{
        return this.http.get(BASE_URL + "api/employee/task/"+id,{
          headers:this.createAuthorizationHeader()
        })
      }

    createComment(id : number,content:string):Observable<any>{
      const params ={
        content : content
      }
        return this.http.post(BASE_URL + "api/employee/task/comment/"+id, null,{
          params:params,
          headers:this.createAuthorizationHeader()
        })
      }
    
      getCommentsByTaskId(taskId : number):Observable<any>{
        return this.http.get(BASE_URL + "api/employee/task/comments/"+taskId,{
          headers:this.createAuthorizationHeader()
        })
      }
    
    private createAuthorizationHeader(): HttpHeaders{
        return new HttpHeaders().set(
          'Authorization','Bearer ' + StorageService.getToken()
        )
      }
}
