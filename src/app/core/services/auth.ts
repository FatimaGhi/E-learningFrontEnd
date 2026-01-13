import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';





// Interfaces matching backend DTOs
export interface StudentSignUpRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  birthDate: string; // Format: YYYY-MM-DD
  phone: string;
}

export interface StudentSignUpResponse {
  id: string;
  keycloakUserId: string;
  email: string;
  firstName: string;
  lastName: string;
  message: string;
  emailVerificationRequired: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface UserInfo {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles?: string[];
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: UserInfo;
}

export interface GlobalResponse<T> {
  status: string;
  data: T;
  errors?: Array<{ message: string }>;
}


@Injectable({
  providedIn: 'root',
})
export class Auth {


   private readonly API_URL = 'http://localhost:9090/auth-service/api/auth';
  private readonly TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'user_info';

  private currentUserSubject = new BehaviorSubject<UserInfo | null>(
    this.getUserFromStorage()
  );
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // * Student Sign Up */
  signUp(request: StudentSignUpRequest): Observable<GlobalResponse<StudentSignUpResponse>> {
    return this.http.post<GlobalResponse<StudentSignUpResponse>>(
      `${this.API_URL}/signup/student`,
      request
    ).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Login
   */
  login(request: LoginRequest): Observable<GlobalResponse<LoginResponse>> {
    return this.http.post<GlobalResponse<LoginResponse>>(
      `${this.API_URL}/login`,
      request
    ).pipe(
      tap(response => {
        if (response.status === 'success' && response.data) {
          this.storeAuthData(response.data);
          this.currentUserSubject.next(response.data.user);
        }
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Logout
   */
  logout(): void {
    this.clearAuthData();
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    // Check if token is expired (optional)
    return !this.isTokenExpired(token);
  }

  /**
   * Get access token
   */
  getAccessToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Get refresh token
   */
  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  /**
   * Get current user
   */
  getCurrentUser(): UserInfo | null {
    return this.currentUserSubject.value;
  }

  /**
   * Store authentication data
   */
  private storeAuthData(loginData: LoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, loginData.accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, loginData.refreshToken);
    localStorage.setItem(this.USER_KEY, JSON.stringify(loginData.user));
  }

  /**
   * Clear authentication data
   */
  private clearAuthData(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  /**
   * Get user from storage
   */
  private getUserFromStorage(): UserInfo | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    if (!userStr) return null;

    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp;
      return Math.floor(new Date().getTime() / 1000) >= expiry;
    } catch {
      return true;
    }
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred. Please try again.';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.error?.errors && Array.isArray(error.error.errors)) {
        errorMessage = error.error.errors.map((e: any) => e.message).join(', ');
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else if (error.status === 401) {
        errorMessage = 'Invalid email or password';
      } else if (error.status === 400) {
        errorMessage = 'Invalid data provided';
      } else if (error.status === 409) {
        errorMessage = 'Email already exists';
      } else if (error.status === 0) {
        errorMessage = 'Cannot connect to server. Please check your connection.';
      }
    }

    return throwError(() => ({ message: errorMessage, status: error.status }));
  }
  
}
