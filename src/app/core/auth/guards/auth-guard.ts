import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // check token --> true x false
  if (localStorage.getItem("socialToken")){
    return true;
  }else {
    // navigate login
    // router.navigate(['/login']);
    // return false;
    
    // we use this way :
    // navigete login onther way :
      return router.parseUrl('/login');
  }
};
