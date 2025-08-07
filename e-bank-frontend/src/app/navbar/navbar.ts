import {Component, OnInit} from '@angular/core';
import {Auth} from '../services/auth';
import {Router} from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  constructor(protected authService:Auth , private router:Router) {
  }

  ngOnInit(): void {
  }

  handleLogout() {
    this.authService.logout()
    this.router.navigateByUrl("/login");
  }


}
