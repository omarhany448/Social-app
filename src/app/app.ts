import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerComponent } from "ngx-spinner";
import { MyTranslateService } from './core/auth/services/my-translate.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('social-media-app');

  private translate = inject(TranslateService);
  private myTranslateServicey = inject(MyTranslateService)

    constructor() {
        this.translate.addLangs(['ar', 'en']);
        if (localStorage.getItem('lang')!) {
          this.translate.use(localStorage.getItem('lang')!);
        }
        // change direction
        this.myTranslateServicey.changeDirection();
    }
}
