import { Component, DestroyRef, inject } from '@angular/core';
import { AuthFormComponent } from '../../../shared/components/auth-form/auth-form.component';
import { UserService } from '../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [AuthFormComponent],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUpComponent {
  private userServie = inject(UserService);
  private destroyRef = inject(DestroyRef);
  
  constructor(private toastr: ToastrService) {}

  onRegister(credentials: { username: string; password: string }) {
    this.userServie.register(credentials)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(
      {
        next: (res: any) => {
          localStorage.setItem('token', res.token);
          credentials.username = '';
          credentials.password = '';
          this.toastr.success("Registration successful","Success");
        },
        error: (err) => {
          this.toastr.error(err.error.message,"Failed");
        }
      });
  }
}

