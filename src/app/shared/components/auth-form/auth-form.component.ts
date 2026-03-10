import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-auth-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule, FontAwesomeModule],
  templateUrl: './auth-form.component.html',
  styleUrl: './auth-form.component.css'
})
export class AuthFormComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  showPassword = false;
  private fb = inject(FormBuilder);
  private library = inject(FaIconLibrary);

  @Input() title: string = '';
  @Input() submitText: string = '';
  @Input() alternateText: string = '';
  @Input() alternateLinkText: string = '';
  @Input() alternateLink: string = '';

  @Output() formSubmit = new EventEmitter<{ username: string; password: string }>();

  ngOnInit(): void {
    this.library.addIcons(
      faEye,
      faEyeSlash
    );
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.submitted = true;
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    this.formSubmit.emit(this.form.value);
  }
}

