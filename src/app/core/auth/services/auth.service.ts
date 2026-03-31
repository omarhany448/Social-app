import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { User } from '../../models/post.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);
  
  userData : User = {} as User;

  signUp(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + '/users/signup',data)
  }

  signIn(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + '/users/signin',data)
  }

  signOut():void {
    // remove token ...... navigate to login
    localStorage.removeItem('socialToken');
    this.router.navigateByUrl('/login');
  }

  getFollowers(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/suggestions?limit=10`)
  }
}
