import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToastController } from '@ionic/angular';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonInput,
  IonButton,
  IonItem,
  IonLabel,
  IonToggle
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonInput,
    IonButton,
    IonItem,
    IonLabel,
    IonToggle
  ]
})
export class HomePage {

  username: string = '';
  password: string = '';
  isFakeGPS: boolean = false;

  private API_URL = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private toast: ToastController
  ) {}

  // ================================
  // 1. DEMO SQL INJECTION (VULNERABLE)
  // ================================
  loginVulnerable() {
    const data = {
      username: this.username,
      password: this.password
    };

    this.http.post<any>(`${this.API_URL}/login-vulnerable`, data)
      .subscribe({
        next: (res) => {
          this.showToast(res.message || 'Login berhasil (raw)', 'warning');
        },
        error: () => {
          this.showToast('Login Gagal', 'danger');
        }
      });
  }

  // ================================
  // 2. DEMO LOGIN SECURE
  // ================================
  loginSecure() {
    const data = {
      username: this.username,
      password: this.password
    };

    this.http.post<any>(`${this.API_URL}/login-secure`, data)
      .subscribe({
        next: (res) => {
          this.showToast(res.message || 'Login berhasil (secure)', 'success');
        },
        error: () => {
          this.showToast('Login Gagal', 'danger');
        }
      });
  }

  // ================================
  // 3. DEMO FAKE GPS LOGGING
  // ================================
  kirimLokasi() {
    const payload = {
      lat: -6.732023,
      lng: 108.552319,
      isMock: this.isFakeGPS
    };

    this.http.post<any>(`${this.API_URL}/absen-lokasi`, payload)
      .subscribe({
        next: (res) => {
          this.showToast(res.message || 'Absen berhasil', 'primary');
        },
        error: (err) => {
          const errorMsg = err?.error?.message || 'Gagal kirim lokasi';
          this.showToast(errorMsg, 'danger');
        }
      });
  }

  // ================================
  // TOAST HELPER
  // ================================
  async showToast(message: string, color: string) {
    const toast = await this.toast.create({
      message,
      duration: 2000,
      color
    });

    await toast.present();
  }
}
