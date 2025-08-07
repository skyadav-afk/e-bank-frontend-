import {Component, OnInit} from '@angular/core';
import {Auth} from './services/auth';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected title = 'e-bank-frontend';

  constructor(private  authService:Auth) {
  }
  ngOnInit(): void {
    this.authService.loadJWTTokenFromLocalStorage();
  }

}
