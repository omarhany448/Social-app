import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { ForgetPasswordComponent } from './features/forget-password/forget-password.component';
import { FeedComponent } from './features/feed/feed.component';
import { ProfileComponent } from './features/profile/profile.component';
import { NotificationComponent } from './features/notification/notification.component';
import { ChangePasswordComponent } from './features/change-password/change-password.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { authGuard } from './core/auth/guards/auth-guard';
import { guestGuard } from './core/auth/guards/guest-guard';
import { DetailsComponent } from './features/details/details.component';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'',component:AuthLayoutComponent, canActivate:[guestGuard],   
        children:[
        {path:'login',component:LoginComponent},
        {path:'register',component:RegisterComponent},
        {path:'forget',component:ForgetPasswordComponent},
    ]},
    {path:'',component:MainLayoutComponent, canActivate:[authGuard],
        children:[
        {path:'feed',component:FeedComponent},
        {path:'profile',component:ProfileComponent},
        {path:'notification',component:NotificationComponent},
        {path:'change',component:ChangePasswordComponent},
        {path:'details/:id',component:DetailsComponent},
    ]},
    {path:'**',component:NotfoundComponent},
];
