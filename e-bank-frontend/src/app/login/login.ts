import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Auth} from '../services/auth';
import {Router} from "@angular/router";

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login  implements OnInit {
  formLogin!: FormGroup;
  constructor(public formBuilder: FormBuilder, private authentication:Auth, private router:Router) { }
  ngOnInit(): void {
    this.formLogin = this.formBuilder.group({
      username: this.formBuilder.control('', [Validators.required]),
      password: this.formBuilder.control('', [Validators.required])
    })
  }


  handleLogin() {
    let username = this.formLogin.value.username;
    let password = this.formLogin.value.password;
    this.authentication.login(username,password).subscribe({
      next: data=> {
        console.log('login success');
        console.log(data);
        this.authentication.loadProfile(data)
        this.router.navigateByUrl("/admin/home");
      },
      error: err=> {
        console.log(err)
      }
    })
  }
  togglePanel(showSignUp: boolean) {
    const container = document.getElementById('container');
    if (container) {
      if (showSignUp) {
        container.classList.add("right-panel-active");
      } else {
        container.classList.remove("right-panel-active");
      }
    }
  }

}
