import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

const TOKEN_KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isLoggedIn$ = new BehaviorSubject<boolean>(this.hasToken());
  readonly isLoggedIn$: Observable<boolean> = this._isLoggedIn$.asObservable();

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this._isLoggedIn$.next(true);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this._isLoggedIn$.next(false);
  }

  private hasToken(): boolean {
    const token = localStorage.getItem(TOKEN_KEY);
    return !!token && token.trim().length > 0;
  }
}

