import { Component, inject, OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../../core/auth/services/auth.service';
import { JsonPipe } from '@angular/common';
import { User } from '../../../../core/models/post.interface';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private translate = inject(TranslateService);


  userData:User = {} as User;

  testWord: string = 'hello';

  ngOnInit(): void {
    initFlowbite();

    this.userData = JSON.parse(localStorage.getItem('socialUser')!);
    this.authService.userData = JSON.parse(localStorage.getItem('socialUser')!);
  }

  logOut():void {
    this.authService.signOut();
  }

  useLanguage(language: string): void {
      this.translate.use(language);
  }
}

