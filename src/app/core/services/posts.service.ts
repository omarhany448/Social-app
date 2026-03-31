import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);

  // header:object = {
  //     headers:{
  //       'AUTHORIZATION' : `Bearer ${localStorage.getItem('socialToken')}`,
  //     },
  //   };
  // this.header

  getAllPosts():Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts`);
  }

  createPost(data:object):Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts`,data);
  }

  getSinglePost(postId: string):Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${postId}`);
  }

  deletePost(postId:string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`);
  }
  
  likePost(postId: string): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/posts/${postId}/like` , {})
  };
}


// ----------------------------------------------------------

// import { HttpClient } from '@angular/common/http';
// import { inject, Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import { environment } from '../../../environments/environment';

// @Injectable({
//   providedIn: 'root',
// })
// export class PostsService {
//   private readonly httpClient = inject(HttpClient);

//   header: object = {
//     headers: {
//     AUTHORIZATION: `Bearer ${localStorage.getItem('socialToken')}`,
//   },
// };
  
//   getAllPosts(): Observable<any> {
//     return this.httpClient.get(environment.baseUrl + `/posts`, {
//       headers: {
//         token: localStorage.getItem('socialToken')!
//       }
//     });
//   }

//   createPost(data: object): Observable<any> {
//     return this.httpClient.post(environment.baseUrl + `/posts`, data, {
//       headers: {
//         token: localStorage.getItem('socialToken')!
//       }
//     });
//   }

//   getSinglePost(postId: string): Observable<any> {
//     return this.httpClient.get(environment.baseUrl + `/posts/${postId}`, {
//       headers: {
//         token: localStorage.getItem('socialToken')!
//       }
//     });
//   }

//   deletePost(postId: string): Observable<any> {
//     return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`, {
//       headers: {
//         token: localStorage.getItem('socialToken')!
//       }
//     });
//   }
// }