import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'auth_token';

  login(username: string, password: string): Observable<boolean> {
    // Mock authentication - accept any username/password
    if (username && password) {
      localStorage.setItem(this.tokenKey, 'mock_token_' + Date.now());
      return of(true).pipe(delay(1000)); // Simulate API delay
    }
    return of(false).pipe(delay(1000));
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}