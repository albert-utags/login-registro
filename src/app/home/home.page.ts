import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonToggle,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonNote,
  IonText,
  ToastController,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonToggle,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonNote,
    IonText,
  ],
})
export class HomePage {
  // Control de pestañas
  vistaActual: string = 'login';

  // Modelo de LOGIN
  loginEmail: string = '';
  loginPassword: string = '';
  loginRecordar: boolean = false;

  // Modelo de REGISTRO
  regNombre: string = '';
  regApellido: string = '';
  regEmail: string = '';
  regPassword: string = '';
  regConfirmPassword: string = '';
  regGenero: string = '';
  regAceptaTerminos: boolean = false;

  constructor(private toastCtrl: ToastController) {}

  async iniciarSesion() {
    if (!this.loginEmail || !this.loginPassword) {
      this.mostrarToast('Por favor llena todos los campos.', 'warning');
      return;
    }
    this.mostrarToast(
      `¡Bienvenido! Sesión iniciada como: ${this.loginEmail}`,
      'success'
    );
  }

  async registrar() {
    if (
      !this.regNombre ||
      !this.regApellido ||
      !this.regEmail ||
      !this.regPassword ||
      !this.regGenero
    ) {
      this.mostrarToast('Por favor llena todos los campos.', 'warning');
      return;
    }
    if (this.regPassword !== this.regConfirmPassword) {
      this.mostrarToast('Las contraseñas no coinciden.', 'danger');
      return;
    }
    if (!this.regAceptaTerminos) {
      this.mostrarToast('Debes aceptar los términos y condiciones.', 'warning');
      return;
    }
    this.mostrarToast(
      `¡Registro exitoso! Bienvenido, ${this.regNombre}!`,
      'success'
    );
    this.limpiarRegistro();
    this.vistaActual = 'login';
  }

  limpiarRegistro() {
    this.regNombre = '';
    this.regApellido = '';
    this.regEmail = '';
    this.regPassword = '';
    this.regConfirmPassword = '';
    this.regGenero = '';
    this.regAceptaTerminos = false;
  }

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2500,
      color: color,
      position: 'bottom',
    });
    await toast.present();
  }
}