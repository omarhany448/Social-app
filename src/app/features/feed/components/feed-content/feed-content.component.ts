import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Post, User } from '../../../../core/models/post.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommentPostComponent } from './comment-post/comment-post.component';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../../core/auth/services/auth.service';

@Component({
  selector: 'app-feed-content',
  imports: [ReactiveFormsModule, CommentPostComponent, RouterLink],
  templateUrl: './feed-content.component.html',
  styleUrl: './feed-content.component.css',
})
export class FeedContentComponent implements OnInit{
  private readonly postsService = inject(PostsService);
  private readonly authService = inject(AuthService);

  content:FormControl = new FormControl("");
  privacy:FormControl = new FormControl("public");

  postsList:Post[] = [];

  userData:User = {} as User;

  userId:string = "";

  saveFile!:File;

  imgUrl : string | ArrayBuffer | null | undefined;

  ngOnInit(): void {
      this.getAllPostsData();
      this.userId = JSON.parse(localStorage.getItem('socialUser')!)?._id

      // this.userData = JSON.parse(localStorage.getItem('socialUser')!);
      this.authService.userData = JSON.parse(localStorage.getItem('socialUser')!);
      this.userData = this.authService.userData;
  }

  getAllPostsData() : void {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        console.log(res.data.posts);

        this.postsList = res.data.posts;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  changeImg(e:Event): void {
    const input = e.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      console.log(input.files[0]);

      this.saveFile = input.files[0];

      // show file html
      const fileReader = new FileReader();
      fileReader.readAsDataURL(this.saveFile);
      fileReader.onload = (e:ProgressEvent<FileReader>)=>{
        this.imgUrl = e.target?.result;
      };
    }
  }

  submitForm(e:Event,form:HTMLFormElement): void {
    e.preventDefault();

    const formData = new FormData();
    if (this.content.value) {
      formData.append('body',this.content.value);
    }
    if (this.privacy.value) {
      formData.append('privacy',this.privacy.value);
    }
    if (this.saveFile) {
      formData.append('image',this.saveFile);
    }

    this.postsService.createPost(formData).subscribe({
      next:(res)=>{
        if (res.success) {
          form.reset();
          this.imgUrl = '';
          this.getAllPostsData();
        }
      },
      error:(err)=>{
        console.log(err);
      },
    });
  }

  deletePostItem(postId:string): void {
    this.postsService.deletePost(postId).subscribe({
      next:(res)=>{
        if (res.success) {
          this.getAllPostsData();
        }
      },
      error:(err)=>{
        console.log(err); 
      }
    });
  }

  likePost(post: Post): void {

  this.postsService.likePost(post._id).subscribe({
    next: (res) => {

      if (post.isLiked) {
        post.likesCount--;
      } else {
        post.likesCount++;
      }

      post.isLiked = !post.isLiked;

    },
    error: (err) => {
      console.log(err);
    }
  });

  }
}
