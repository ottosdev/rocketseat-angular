import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ILogin } from '../interfaces/login';
import { UserService } from '../../services/user.service';
import { UserAuthService } from '../../services/user-auth.service';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  loginErrorMessage = '';
  userForm!: FormGroup;
  private readonly fbBuilder = inject(FormBuilder);
  private readonly _userService = inject(UserService);
  private readonly _userAuthService = inject(UserAuthService);
  private readonly _router = inject(Router);

  ngOnInit() {
    this.userForm = this.fbBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  login() {
    if (this.userForm.invalid) return;
    const payload: ILogin = this.userForm.value;
    this._userService.login(payload).subscribe({
      next: (response) => {
        this._userAuthService.setUserToken(response.data.token);
        this._router.navigate(['/products']);
      },
      error: (error: HttpErrorResponse) => {
        this.loginErrorMessage = error.error.message;
      },
    });
  }
}
