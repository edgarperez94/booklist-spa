<template>
  <div id="app">
    <header class="header">
      <h1>BookList SPA</h1>
      <p class="subtitulo">Gestor interactivo de libros con Vue</p>

      <div class="contador-box">
        <p>Usuario: {{ nombreUsuario }}</p>
        <button @click="sumarClick">
          Clicks de prueba: {{ contador }}
        </button>
      </div>

      <nav class="nav">
        <router-link to="/">Inicio</router-link>
        <router-link to="/libros">Lista de libros</router-link>
      </nav>
    </header>

    <main class="contenido">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      nombreUsuario: 'Edgar',
      contador: 0
    }
  },
  methods: {
    sumarClick() {
      this.contador++
    }
  }
}
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f4f7fb;
  color: #222;
}

#app {
  min-height: 100vh;
}

.header {
  background: #1f3c88;
  color: white;
  padding: 24px;
  text-align: center;
}

.subtitulo {
  margin-top: 8px;
}

.contador-box {
  margin-top: 16px;
}

.contador-box button {
  margin-top: 10px;
  padding: 10px 16px;
  border: none;
  background: #ffb703;
  cursor: pointer;
  border-radius: 6px;
}

.nav {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 18px;
}

.nav a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.nav a.router-link-exact-active {
  text-decoration: underline;
}

.contenido {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
}
</style>