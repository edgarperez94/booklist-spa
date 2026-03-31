<template>
  <section class="inicio">
    <h2>Inicio</h2>
    <p>
      Bienvenido a BookList, una SPA para registrar, visualizar, filtrar y revisar
      detalles de libros.
    </p>

    <div class="caja">
      <p><strong>Funciones principales:</strong></p>
      <ul>
        <li>Agregar libros con formulario reactivo</li>
        <li>Visualizar catálogo</li>
        <li>Filtrar por autor o categoría</li>
        <li>Eliminar libros</li>
        <li>Ver detalle de cada libro</li>
      </ul>
    </div>

    <button @click.once="mostrarMensaje">
      Mostrar mensaje una sola vez
    </button>

    <p v-show="mensajeVisible" class="mensaje">
      Este mensaje se activó con <strong>@click.once</strong>.
    </p>
  </section>
</template>

<script>
export default {
  name: 'InicioView',
  data() {
    return {
      mensajeVisible: false
    }
  },
  methods: {
    mostrarMensaje() {
      this.mensajeVisible = true
    }
  }
}
</script>

<style scoped>
.inicio {
  background: white;
  padding: 24px;
  border-radius: 10px;
}

.caja {
  background: #eef4ff;
  padding: 16px;
  margin: 18px 0;
  border-radius: 8px;
}

button {
  padding: 10px 16px;
  border: none;
  background: #1f3c88;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.mensaje {
  margin-top: 16px;
  color: #1f3c88;
  font-weight: bold;
}
</style>