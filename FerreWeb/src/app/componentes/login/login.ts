import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../../servicios/auth';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  correo = '';
  contrasenia = ''; 
  error = '';

  constructor(private auth: Auth, private router: Router) {}

  iniciarSesion(){
     const datos = {
      correo: this.correo,
      contrasenia: this.contrasenia
    };


    this.auth.login(datos).subscribe({ 
      next: (response) => {
        console.log(response); // para ver qué llega
        const rol = (response.rol ?? '').toString().trim().toLowerCase();
    
        localStorage.setItem('token', response.token);

        this.auth.setUsuario(response);

        if (rol === 'admin') {
          this.router.navigate(['/panelAdmin']);
        } 
        else if(rol === 'cliente'){
           this.router.navigate(['/banner']);
        }
        else {
          this.error = 'No tienes permisos de administrador';
        }  

      },
      error: (err) => {
        console.error(err);
        this.error = 'Credenciales incorrectas';
      }
    });
  }// fin de la funcion iniciar sesion
}///fin de la class Login
