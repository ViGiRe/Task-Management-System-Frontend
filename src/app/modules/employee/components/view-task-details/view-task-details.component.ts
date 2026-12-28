import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { AdminService } from 'src/app/modules/admin/services/admin.service';

@Component({
  selector: 'app-view-task-details',
  templateUrl: './view-task-details.component.html',
  styleUrls: ['./view-task-details.component.scss']
})
export class ViewTaskDetailsComponent {

  taskId : number = this.activatedRoute.snapshot.params['id'];
    taskData : any;
    comments:any;
    commentForm! : FormGroup
  
    constructor(private adminService:AdminService,private activatedRoute:ActivatedRoute, private fb:FormBuilder, private snackBar : MatSnackBar){}
  
    ngOnInit(){
      this.getTaskById();
      this.getCommentsByTaskId();
      this.commentForm = this.fb.group({
        content : [null,[Validators.required]]
      })
    }
  
    getTaskById(){
      this.adminService.getTaskById(this.taskId).subscribe((res) => {
          this.taskData = res;
      })
    }
  
    getCommentsByTaskId(){
      this.adminService.getCommentsByTaskId(this.taskId).subscribe((res) => {
          this.comments = res;
      })
    }
  
    publishComment(){
      this.adminService.createComment(this.taskId,this.commentForm.get("content")?.value).subscribe((res) => {
        if (res != null) {
            this.snackBar.open("Comment Posted Successfully","Close",{duration:5000});
            this.getCommentsByTaskId();
        }else{
          this.snackBar.open("Something went wrong..","Close",{duration:5000})
        }
      })
    }
}
