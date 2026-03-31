import { Component, inject, Input, OnInit , Output, EventEmitter } from '@angular/core';
import { CommentsService } from './comments.service';
import { Comments } from './comments.interface';
import { User } from '../../../../../core/models/post.interface';
import { AuthService } from '../../../../../core/auth/services/auth.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-comment-post',
  imports: [FormsModule],
  templateUrl: './comment-post.component.html',
  styleUrl: './comment-post.component.css',
})
export class CommentPostComponent implements OnInit {
  private readonly commentsService = inject(CommentsService);
  private readonly authService = inject(AuthService);

  @Input() postId:string = "";

  @Output() commentCreated = new EventEmitter<void>();

  commentList:Comments[] = [];

  userData:User = {} as User;

  data:string = '';
  
  ngOnInit(): void {
      this.getCommentPost();

      this.authService.userData = JSON.parse(localStorage.getItem('socialUser')!);
      this.userData = this.authService.userData;
  }

  getCommentPost(): void {
    this.commentsService.getPostComment(this.postId).subscribe({
      next:(res)=>{
        console.log(res);
        this.commentList = res.data.comments;
      },
      error:(err)=>{
        console.log(err);
      },
    });
  }

  createComment(): void {

  let body = {
    content: this.data
  }

  this.commentsService.createComment(this.postId , body).subscribe({
    next:(res)=>{
      console.log(res);

      this.commentList.unshift(res.data.comment);
      this.data = "";
      this.commentCreated.emit();
    },
    error:(err)=>{
      console.log(err);
    }
  });

}
}
