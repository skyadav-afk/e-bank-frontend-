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
  signupForm!: FormGroup;
  cities: string[] = [
    'Tetouan',
  "Tanger" ,
  "Al Hoceïma",
  "Oujda" ,
  "Nador",
  "Fès",
  "Meknès",
  "Taza",
  "Khénifra",
  "Beni Mellal",
  "Khouribga",
  "Casablanca",
  "Settat",
  "El Jadida",
  "Safi",
  "Essaouira",
  "Agadir",
  "Taroudant",
  "Tiznit",
  "Laâyoune",
  "Dakhla",
  "Errachidia",
  "Midelt",
  "Ouarzazate",
  "Zagora",
  "Guelmim",
  "Tan-Tan",
  "Marrakech",
  "Rabat",
  ];
  constructor(public formBuilder: FormBuilder,
              private authentication:Auth,
              private router:Router) { }
  ngOnInit(): void {
    this.formLogin = this.formBuilder.group({
      username: this.formBuilder.control('', [Validators.required]),
      password: this.formBuilder.control('', [Validators.required])
    })
    this.signupForm = this.formBuilder.group({
      name: this.formBuilder.control('', [Validators.required]),
      email: this.formBuilder.control('', [Validators.required]),
      city: this.formBuilder.control('', [Validators.required]),
      password: this.formBuilder.control('', [Validators.required])
    })

  }

  handleLogin() {
    let username = this.formLogin.value.username;
    let password = this.formLogin.value.password;
    this.authentication.login(username,password).subscribe({
      next: data=> {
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

  handleSignUp() {
    if (this.signupForm.valid) {
      const formData = this.signupForm.value;
      this.authentication.signup(formData).subscribe({
        next: data => {
          alert("Customer Saved Successfully!");
          this.signupForm.reset();
        },
        error: error => console.log(error),
      })
    }
    else {
      console.log('Form is invalid!');
    }
  }
}
