import { Component, DestroyRef, inject } from '@angular/core';
import { AuthFormComponent } from '../../../shared/components/auth-form/auth-form.component';
import { UserService } from '../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [AuthFormComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private userServie = inject(UserService);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private auth = inject(AuthService);

  constructor(private toastr: ToastrService) {}
  
  onLogin(credentials: { username: string; password: string }) {
    this.userServie.login(credentials)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(
      {
        next: (res: any) => {
          this.auth.setToken(res.token);

          credentials.username = '';
          credentials.password = '';

          this.toastr.success("Login successful","Success");

          this.router.navigate(['/products']);
          
        },
        error: (err) => {
          this.toastr.error(err.error.message,"Failed");
        }
      });
  }
}

