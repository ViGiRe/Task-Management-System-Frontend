import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  listOfTasks:any = [];

  constructor(private employeeService :EmployeeService,private snackBar:MatSnackBar){
    this.getTasks();
  }

  getTasks(){
    this.employeeService.getEmployeeTasksById().subscribe((res) =>{
      console.log(res);
      this.listOfTasks = res;
    })
  }

  updateStatus(id:number,status:string){
    this.employeeService.updateTask(id,status).subscribe((res) => {
      if (res.id != null) {
      this.snackBar.open("Task updated successfully","Close",{duration:5000});
      this.getTasks();
      }
      else{
      this.snackBar.open("Getting Error while updating the task","Close",{duration:5000});
      }
    })
  }
}
