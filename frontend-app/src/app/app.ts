// src/app/app.ts  <-- Pega esto aquí

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // Importante si usas interpolación básica

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  template: `
    <div style="padding: 2rem; font-family: system-ui;">
      <h1>🛡️ Fase 1: Defensa Natural de Angular</h1>
      
      <div style="background: #f0f0f0; padding: 1rem; border-radius: 8px;">
        <label>Payload de Ataque (Ejemplo: &lt;img src=x onerror=alert("HACKEADO")&gt;):</label>
        <textarea [(ngModel)]="inputText" style="width: 100%; margin-top: 5px;" rows="3"></textarea>
        <button (click)="enviar()" style="margin-top: 10px;">Enviar Ataque a Backend</button>
      </div>

      <hr>

      <h3>Posts Almacenados (Vista Segura):</h3>
      
      @for (post of posts(); track post.id) {
        <div style="border-bottom: 1px solid #ccc; padding: 10px 0;">
          <div style="font-weight: bold; color: blue;">
             {{ post.content }}
          </div>
        </div>
      }
    </div>
  `
})
export class AppComponent { // El nombre de la clase sigue siendo AppComponent
  private http = inject(HttpClient); 

  inputText = signal('<img src=x onerror=alert("HACKEADO")>');
  posts = signal<any[]>([]);

  constructor() {
    this.cargar();
  }

  cargar() {
    this.http.get<any[]>('http://localhost:3000/api/posts')
      .subscribe(data => this.posts.set(data));
  }

  enviar() {
    this.http.post('http://localhost:3000/api/posts', { content: this.inputText() })
      .subscribe(() => {
        this.inputText.set('');
        this.cargar();
      });
  }
}