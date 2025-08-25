import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {

  vidaJugador1: number = 100;
  vidaJugador2: number = 100;
  turnoJugador: number = 1;
  ataqueFuerteJugador1: boolean = true;
  ataqueFuerteJugador2: boolean = true;

  ngOnInit(): void {
    const anchoVentana = window.innerWidth;
    const altoVentana = window.innerHeight;

    const jugador1 = document.getElementById("jugador-1");
    const jugador2 = document.getElementById("jugador-2");

    if (jugador1) {
      jugador1.style.left = Math.random() * (anchoVentana - 100) + "px";
      jugador1.style.top = Math.random() * (altoVentana - 100) + "px";
    }

    if (jugador2) {
      jugador2.style.left = Math.random() * (anchoVentana - 100) + "px";
      jugador2.style.top = Math.random() * (altoVentana - 100) + "px";
    }

    const turno = document.getElementById("turno-jugador");
    if (turno) {
      turno.innerText = "Turno del Jugador: " + this.turnoJugador;
    }
  }

  atacar(): void {
    let daño = Math.floor(Math.random() * 20) + 1;
    if (this.turnoJugador === 1) {
      this.vidaJugador2 -= daño;
      if (daño < 10){
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque a una pierna: " + daño + " daño";
        }
      } else if (daño >= 10 && daño < 15){
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque al torso: " + daño + " daño";
        }
      } else {
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque a la cabeza: " + daño + " daño";
        }
      }
    } else {
      this.vidaJugador1 -= daño;
      if (daño < 10){
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque a una pierna: " + daño + " daño";
        }
      } else if (daño >= 10 && daño < 15){
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque al torso: " + daño + " daño";
        }
      } else {
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque a la cabeza: " + daño + " daño";
        }
      }
    }

    this.actualizarBarraDeVida();
    this.verificarGanador();
    this.cambiarTurno();
  }

  ataqueFuerte(): void {
    let daño = Math.floor(Math.random() * 40) + 1;
    if (this.turnoJugador === 1) {
      if (this.ataqueFuerteJugador1) {
        this.ataqueFuerteJugador1 = false;
        this.vidaJugador2 -= daño;
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque Fuerte realizado: " + daño + " daño";
        }
      } else {
        Swal.fire({
          title: '¡Ataque Fuerte ya utilizado!',
          icon: 'warning',
          confirmButtonText: 'Aceptar'
        });
      }
    } else {
      if (this.ataqueFuerteJugador2) {
        this.ataqueFuerteJugador2 = false;
        this.vidaJugador1 -= daño;
        let info = document.getElementById("info");
        if (info) {
          info.innerHTML = "Ataque Fuerte realizado: " + daño + " daño";
        }
      } else {
        Swal.fire({
          title: '¡Ataque Fuerte ya utilizado!',
          icon: 'warning',
          confirmButtonText: 'Aceptar'
        });
      }
    }

    this.actualizarBarraDeVida();
    this.verificarGanador();
    this.cambiarTurno();
  }

  cambiarTurno(): void {
    this.turnoJugador = this.turnoJugador === 1 ? 2 : 1;

    const turno = document.getElementById("turno-jugador");
    if (turno) {
      turno.innerText = "Turno del Jugador: " + this.turnoJugador;
    }
  }

  verificarGanador(): void {
    if (this.vidaJugador1 <= 0) {
      this.vidaJugador1 = 0;
      this.actualizarBarraDeVida();
      Swal.fire({
        title: '¡Jugador 2 gana!',
        icon: 'success',
        confirmButtonText: 'Reiniciar'
      }).then(() => {
        location.reload();
      });
    } else if (this.vidaJugador2 <= 0) {
      this.vidaJugador2 = 0;
      this.actualizarBarraDeVida();
      Swal.fire({
        title: '¡Jugador 1 gana!',
        icon: 'success',
        confirmButtonText: 'Reiniciar'
      }).then(() => {
        location.reload();
      });
    }
  }

  actualizarBarraDeVida(): void {
    const barra1 = document.getElementById("vida-1");
    const barra2 = document.getElementById("vida-2");

    if (barra1) {
      barra1.style.width = this.vidaJugador1 + "%";
      barra1.style.backgroundColor =
        this.vidaJugador1 <= 30 ? "red" :
        this.vidaJugador1 <= 50 ? "orange" : "#28a745";
    }

    if (barra2) {
      barra2.style.width = this.vidaJugador2 + "%";
      barra2.style.backgroundColor =
        this.vidaJugador2 <= 30 ? "red" :
        this.vidaJugador2 <= 50 ? "orange" : "#28a745";
    }

    const texto1 = document.getElementById("vida-texto-1");
    const texto2 = document.getElementById("vida-texto-2");

    if (texto1) texto1.innerText = this.vidaJugador1 + " / 100";
    if (texto2) texto2.innerText = this.vidaJugador2 + " / 100";
  }
}
