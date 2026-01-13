import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { StudentSignUpRequest, Auth, GlobalResponse, StudentSignUpResponse } from '../../../core/services/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {
  signupForm: FormGroup;
  loading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {
    this.signupForm = this.fb.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        email: ['', [Validators.required, Validators.email]],
        birthDate: ['', [Validators.required, this.pastDateValidator]],
        phone: ['', [Validators.required, this.moroccanPhoneValidator]],
        password: ['', [Validators.required, Validators.minLength(8), this.strongPasswordValidator]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  // Custom Validators
  pastDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate < today ? null : { futureDate: true };
  }

  moroccanPhoneValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const phoneRegex = /^(\+212|0)[5-7][0-9]{8}$/;
    return phoneRegex.test(control.value) ? null : { invalidPhone: true };
  }

  strongPasswordValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const hasUpperCase = /[A-Z]/.test(control.value);
    const hasLowerCase = /[a-z]/.test(control.value);
    const hasDigit = /\d/.test(control.value);
    return hasUpperCase && hasLowerCase && hasDigit ? null : { weakPassword: true };
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  // Getters
  get firstName() { return this.signupForm.get('firstName'); }
  get lastName() { return this.signupForm.get('lastName'); }
  get email() { return this.signupForm.get('email'); }
  get birthDate() { return this.signupForm.get('birthDate'); }
  get phone() { return this.signupForm.get('phone'); }
  get password() { return this.signupForm.get('password'); }
  get confirmPassword() { return this.signupForm.get('confirmPassword'); }

  togglePasswordVisibility(): void { this.showPassword = !this.showPassword; }
  toggleConfirmPasswordVisibility(): void { this.showConfirmPassword = !this.showConfirmPassword; }

  formatPhoneNumber(): void {
    const phoneControl = this.phone;
    if (!phoneControl) return;
    let value = phoneControl.value.replace(/\D/g, '');
    if (value.startsWith('0') && value.length > 1) value = '212' + value.substring(1);
    if (value.startsWith('212') && !phoneControl.value.startsWith('+')) {
      phoneControl.setValue('+' + value, { emitEvent: false });
    }
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      Object.keys(this.signupForm.controls).forEach(key => this.signupForm.get(key)?.markAsTouched());
      this.loading = false;
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.signupForm.value;
    const signupRequest: StudentSignUpRequest = {
      firstName: formValue.firstName.trim(),
      lastName: formValue.lastName.trim(),
      email: formValue.email.trim().toLowerCase(),
      birthDate: formValue.birthDate,
      phone: formValue.phone.trim(),
      password: formValue.password
    };

    this.authService.signUp(signupRequest).subscribe({
      next: (response: GlobalResponse<StudentSignUpResponse>) => {
        console.log('FULL RESPONSE:', response);

        if (response?.status === 'success' && response.data) {
          this.successMessage = response.data.message || 'Account created successfully!';
          if (response.data.emailVerificationRequired) {
            this.successMessage += ' Please check your email to verify your account.';
          }
          setTimeout(() => {
            this.router.navigate(['/login'], { queryParams: { registered: 'true' } });
          }, 2000);
        }
      },
      error: (error: any) => {
        this.loading = false;
        if (error?.errors?.length) this.errorMessage = error.errors[0].message;
        else this.errorMessage = error?.message || 'Registration failed. Please try again.';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      complete: () => { this.loading = false; }
    });
  }

  getMaxBirthDate(): string {
    const today = new Date();
    today.setFullYear(today.getFullYear() - 13);
    return today.toISOString().split('T')[0];
  }

  getMinBirthDate(): string {
    const today = new Date();
    today.setFullYear(today.getFullYear() - 100);
    return today.toISOString().split('T')[0];
  }
}
