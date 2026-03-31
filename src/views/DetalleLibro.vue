<template>
  <section class="detalle">
    <div v-if="libro">
      <h2>Detalle del libro</h2>
      <h3>{{ libro.titulo }}</h3>
      <p><strong>Autor:</strong> {{ libro.autor }}</p>
      <p><strong>Categoría:</strong> {{ libro.categoria }}</p>
      <p><strong>Descripción:</strong> {{ libro.descripcion }}</p>

      <router-link to="/libros" class="volver">Volver a la lista</router-link>
    </div>

    <div v-else>
      <h2>Libro no encontrado</h2>
      <p>El libro que buscas no existe o fue eliminado.</p>
      <router-link to="/libros" class="volver">Volver a la lista</router-link>
    </div>
  </section>
</template>

<script>
import { libros } from '../data/libros'

export default {
  name: 'DetalleLibro',
  props: ['id'],
  data() {
    return {
      libros
    }
  },
  computed: {
    libro() {
      return this.libros.find((item) => item.id === Number(this.id))
    }
  }
}
</script>

<style scoped>
.detalle {
  background: white;
  padding: 24px;
  border-radius: 10px;
}

.volver {
  display: inline-block;
  margin-top: 18px;
  padding: 10px 14px;
  text-decoration: none;
  background: #1f3c88;
  color: white;
  border-radius: 6px;
}
</style>