import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../servicios/auth';

@Component({
  selector: 'app-acceso',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './acceso.html',
  styleUrl: './acceso.css',
})
export class Acceso {
  modo: 'login' | 'registro' = 'login';
  procesandoAcceso = false;

  correo = '';
  contrasenia = '';
  errorLogin = '';
  erroresLogin: Record<string, string> = {};

  nombre = '';
  correoRegistro = '';
  telefono = '';
  contraseniaRegistro = '';
  mensajeRegistro = '';
  errorRegistro = '';
  errores: Record<string, string> = {};

  constructor(
    private auth: Auth,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const modo = params['modo'];
      const url = this.router.url;

      if (modo === 'registro' || url.startsWith('/registro')) {
        this.modo = 'registro';
        return;
      }

      this.modo = 'login';
    });
  }

  cambiarModo(modo: 'login' | 'registro') {
    this.modo = modo;
    this.errorLogin = '';
    this.errorRegistro = '';
    this.mensajeRegistro = '';
    this.erroresLogin = {};
    this.errores = {};
  }

  iniciarSesion() {
    this.erroresLogin = this.validarLogin();
    this.errorLogin = '';

    if (Object.keys(this.erroresLogin).length > 0) {
      this.errorLogin = 'Completa los campos obligatorios para iniciar sesion.';
      return;
    }

    this.procesandoAcceso = true;

    const datos = {
      correo: this.correo,
      contrasenia: this.contrasenia,
    };

    this.auth.login(datos).subscribe({
      next: async response => {
        const rol = (response.rol ?? '').toString().trim().toLowerCase();

        if (rol === 'admin') {
          this.auth.setUsuario(response);
          await this.redirigirDespuesDeAcceso('/panelAdmin');
          return;
        }

        if (rol === 'cliente') {
          this.auth.setUsuario(response);
          await this.redirigirDespuesDeAcceso('/paginaPrincipal');
          return;
        }

        this.procesandoAcceso = false;
        this.errorLogin = 'No fue posible validar el tipo de cuenta.';
      },
      error: () => {
        this.procesandoAcceso = false;
        this.errorLogin = 'Credenciales incorrectas.';
      },
    });
  }

  registrar() {
    this.errores = this.validarRegistro();
    this.errorRegistro = '';
    this.mensajeRegistro = '';

    if (Object.keys(this.errores).length > 0) {
      this.errorRegistro = 'Corrige los campos marcados antes de continuar.';
      return;
    }

    this.procesandoAcceso = true;

    const datos = {
      nombre: this.nombre,
      correo: this.correoRegistro,
      telefono: this.telefono,
      contrasenia: this.contraseniaRegistro,
    };

    this.auth.register(datos).subscribe({
      next: () => {
        this.auth
          .login({
            correo: this.correoRegistro,
            contrasenia: this.contraseniaRegistro,
          })
          .subscribe({
            next: async loginResponse => {
              this.mensajeRegistro = 'Cuenta creada con exito. Entrando al panel de cliente...';
              this.auth.setUsuario(loginResponse);
              await this.redirigirDespuesDeAcceso('/paginaPrincipal');
            },
            error: () => {
              this.procesandoAcceso = false;
              this.mensajeRegistro =
                'La cuenta se creo correctamente, pero necesitas iniciar sesion para continuar.';
            },
          });
      },
      error: err => {
        this.procesandoAcceso = false;
        if (err.error?.errors) {
          this.errores = err.error.errors;
          return;
        }

        this.errorRegistro = 'No se pudo completar el registro.';
      },
    });
  }

  limpiarErrorLogin(campo: string) {
    delete this.erroresLogin[campo];
  }

  limpiarErrorRegistro(campo: string) {
    delete this.errores[campo];
  }

  private validarLogin() {
    const errores: Record<string, string> = {};

    if (!this.correo.trim()) {
      errores['correo'] = 'El correo es obligatorio.';
    } else if (!this.esCorreoValido(this.correo)) {
      errores['correo'] = 'Ingresa un correo valido.';
    }

    if (!this.contrasenia.trim()) {
      errores['contrasenia'] = 'La contrasena es obligatoria.';
    }

    return errores;
  }

  private validarRegistro() {
    const errores: Record<string, string> = {};

    if (!this.nombre.trim()) {
      errores['nombre'] = 'El nombre es obligatorio.';
    }

    if (!this.telefono.trim()) {
      errores['telefono'] = 'El telefono es obligatorio.';
    } else if (!/^[0-9+\-\s()]{10,}$/.test(this.telefono.trim())) {
      errores['telefono'] = 'Ingresa un telefono valido.';
    }

    if (!this.correoRegistro.trim()) {
      errores['correo'] = 'El correo es obligatorio.';
    } else if (!this.esCorreoValido(this.correoRegistro)) {
      errores['correo'] = 'Ingresa un correo valido.';
    }

    if (!this.contraseniaRegistro.trim()) {
      errores['contrasenia'] = 'La contrasena es obligatoria.';
    } else if (this.contraseniaRegistro.trim().length < 6) {
      errores['contrasenia'] = 'La contrasena debe tener al menos 6 caracteres.';
    }

    return errores;
  }

  private esCorreoValido(correo: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim());
  }

  private async redirigirDespuesDeAcceso(ruta: string) {
    await new Promise(resolve => setTimeout(resolve, 900));

    try {
      const navego = await this.router.navigateByUrl(ruta);

      if (!navego) {
        this.procesandoAcceso = false;
        this.errorLogin = 'No se pudo abrir la siguiente pantalla.';
      }
    } catch {
      this.procesandoAcceso = false;
      this.errorLogin = 'No se pudo abrir la siguiente pantalla.';
    }
  }
}
