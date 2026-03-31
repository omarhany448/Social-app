import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  
  private readonly authService = inject(AuthService);
  // programming routing
  private readonly router = inject(Router); 
  private readonly fb = inject(FormBuilder);
  
  // FormBuilder
  loginForm : FormGroup = this.fb.group({
    login: ['',[Validators.required,Validators.minLength(3)]],
    password: ['',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)     
      ]]
  });

  // Onther way called FormGroup but we use FormBuilder way

  // loginForm : FormGroup = new FormGroup({
  // login: new FormControl('',[Validators.required,Validators.minLength(3)]),
  // password: new FormControl('',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
  // });

  msgError:string = "";
  looding:boolean = false;
  loginSubscribe:Subscription = new Subscription();


  submitForm():void {
    if (this.loginForm.valid) {
      this.looding = true;
      this.loginSubscribe.unsubscribe();
      this.authService.signIn(this.loginForm.value).subscribe({
        next:(res)=>{
          console.log('Login response:', res);
          if(res.success){
            console.log(res);

            // save Token in local storage

            localStorage.setItem('socialToken', res.data.token);
            localStorage.setItem('socialUser', JSON.stringify(res.data.user));

            // navigate to feed page using programming routing
            // this.router.navigate(['/feed']);
            this.router.navigateByUrl('/feed').then(() => {
              console.log('Navigation to feed complete');
            });
          }
        },
        error:(err:HttpErrorResponse)=>{
          this.msgError =  err.error.message;
          this.looding = false;
        },
        complete:()=>{
          this.looding = false;
        }
      });
    
      // console.log(this.loginForm.value);
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
