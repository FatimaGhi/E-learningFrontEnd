import { Component,EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

   mobileMenuOpen = false;

  @Output() login = new EventEmitter<void>();
  @Output() signup = new EventEmitter<void>();

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  onLogin(): void {
    this.login.emit();
  }

  onSignup(): void {
    this.signup.emit();
  }

}
