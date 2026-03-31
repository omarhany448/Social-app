import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { Post, User } from '../../core/models/post.interface';
import { ProfileService } from './profile.service';
import { Profile } from '../../core/models/profile.interface';
import { RouterLink } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-profile',
  imports: [RouterLink, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit{
  private readonly authService = inject(AuthService);
  private readonly profileService = inject(ProfileService);
  private readonly postsService = inject(PostsService);

  userData:User = {} as User;

  profileData:Profile = {} as Profile;

  myPost:Profile = {} as Profile;

  myPosts:Post [] = [];

  selectedImage: string | null = null;

  activeTab: string = 'posts';

  activeClass =
    'px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold';

  inactiveClass =
    'px-4 py-2 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';


  ngOnInit(): void {
      this.getMyprofileData();
      // this.getMypostProfile();

      // this.authService.userData = JSON.parse(localStorage.getItem('socialUser')!);
      // this.userData = this.authService.userData;
  }

  getMyprofileData(): void {
    this.profileService.getMyProfile().subscribe({
      next: (res)=> {
        // console.log(res);
        const user = res.data.user
        this.profileData = user;
        this.getMypostProfile();
      },
      error: (err)=> {
        console.log(err);
      }
    });
  }

  getMypostProfile(): void {
  this.profileService.getMyPost().subscribe({
    next: (res: any) => {
      const allPosts = res.data.posts; 

      this.myPosts = allPosts.filter((post: Post) => post.user._id === this.profileData._id);

      console.log(this.myPosts); 
    },
    error: (err) => console.log(err)
  });
}

openImage(img: string) {
  this.selectedImage = img;
}

closeImage() {
  this.selectedImage = null;
}

// likePost(post: Post): void {

//   this.postsService.likePost(post._id).subscribe({
//     next: (res) => {

//       if (post.isLiked) {
//         post.likesCount--;
//       } else {
//         post.likesCount++;
//       }

//       post.isLiked = !post.isLiked;

//     },
//     error: (err) => {
//       console.log(err);
//     }
//   });

//   }

}
