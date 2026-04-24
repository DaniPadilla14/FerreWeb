import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../servicios/auth';
import { Router } from '@angular/router';


@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './registro.html',
  styleUrl: './registro.css',
}) 
export class Registro {

  nombre = '';
  correo = '';
  telefono = '';
  contrasenia = '';
  mensaje = '';
  error = '';

  constructor(private auth: Auth, private router: Router) {}

  errores: any = {};

  registrar(){
    this.errores = {};
    this.mensaje ='';
    this.error = '';

    // 🔴 VALIDACIONES FRONTEND
    if (!this.nombre.trim()) {
      this.errores.nombre = "El nombre es obligatorio";
    }

    if (!this.telefono.trim()) {
      this.errores.telefono = "El teléfono es obligatorio";
    } else if (!/^[0-9]+$/.test(this.telefono)) {
      this.errores.telefono = "Solo números permitidos";
    }

    if (!this.correo.trim()) {
      this.errores.correo = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.correo)) {
      this.errores.correo = "Correo inválido";
    }

    if (!this.contrasenia.trim()) {
      this.errores.contrasenia = "La contraseña es obligatoria";
    } else if (this.contrasenia.length < 6) {
      this.errores.contrasenia = "Mínimo 6 caracteres";
    }

    // 🚫 Si hay errores, no llamar API
    if (Object.keys(this.errores).length > 0) {
      return;
    }

    const datos = {
      nombre: this.nombre,
      correo: this.correo,
      telefono: this.telefono,
      contrasenia: this.contrasenia
    };

    console.log(datos); 

    this.auth.register(datos).subscribe({
      next: (response) => {
        this.mensaje = "Usuario registrado con éxito";
        console.log(response);
        this.auth.setUsuario(response);
        this.router.navigate(['/paginaPrincipal']);

      },
      error: (err) => {
        console.error(err);
        if (err.error && err.error.errors) {
          this.errores = err.error.errors ;
        } 
        else {
          this.error = "Ocurrió un error al registrar";
        }
      }
    });// fin del subscribe
  }//fin del metodo registrar


  validarContrasenia() {
    if (!this.contrasenia) {
      this.errores.contrasenia = "La contraseña es obligatoria";
    } else if (this.contrasenia.length < 6) {
      this.errores.contrasenia = "Mínimo 6 caracteres";
    } else if (this.contrasenia.length > 10) {
      this.errores.contrasenia = "Máximo 10 caracteres";
    } else {
      delete this.errores.contrasenia;
    }
  }

  validarNombre(){
    if (!this.nombre) {
      this.errores.nombre = "El nombre es obligatorio";  
    }
    else if (this.nombre.length < 4) {
      this.errores.nombre = "El nombre debe tener al menos 4 caracteres";
    }
    else if (this.nombre.length > 20){
      this.errores.nombre = "Maximo 20 caracteres";
    }
    else {
      delete this.errores.nombre;
    }
  }


  validarTelefono (){
    if (!this.telefono) {
      this.errores.telefono = "El teléfono es obligatorio";
    }
    else if (!/^[0-9]+$/.test(this.telefono)) {
      this.errores.telefono = "Solo números permitidos";
    }
    else if (this.telefono.length > 10){
      this.errores.telefono = "Maximo 10 caracteres";
    }
    else {
      delete this.errores.telefono;
    }
  }
}
