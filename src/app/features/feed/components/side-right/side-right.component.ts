import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { Follower } from '../../../../core/models/follower.interface';
import { SearchPipe } from '../../../../shared/pipes/search-followers/search-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-side-right',
  imports: [SearchPipe, FormsModule],
  templateUrl: './side-right.component.html',
  styleUrl: './side-right.component.css',
})
export class SideRightComponent implements OnInit{
  private readonly authService = inject(AuthService);
  
  listFollowers: Follower[] = [];
  inputData: string = '';

  ngOnInit(): void {
      this.getFollowers();
  }

  getFollowers(): void {
    this.authService.getFollowers().subscribe({
      next: (res)=>{
        this.listFollowers = res.data.suggestions;
      }
    })
  }

}
