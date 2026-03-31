<template>
  <article class="card">
    <h3>{{ libro.titulo }}</h3>
    <p><strong>Autor:</strong> {{ libro.autor }}</p>
    <p><strong>Categoría:</strong> {{ libro.categoria }}</p>

    <p v-show="mostrarDescripcion">
      <strong>Descripción:</strong> {{ libro.descripcion }}
    </p>

    <div class="acciones">
      <button @click="toggleDescripcion">
        {{ mostrarDescripcion ? 'Ocultar descripción' : 'Mostrar descripción' }}
      </button>

      <router-link :to="`/libros/${libro.id}`">Ver detalle</router-link>

      <button @click="$emit('eliminar-libro', libro.id)">Eliminar</button>
    </div>
  </article>
</template>

<script>
export default {
  name: 'LibroCard',
  props: {
    libro: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      mostrarDescripcion: false
    }
  },
  methods: {
    toggleDescripcion() {
      this.mostrarDescripcion = !this.mostrarDescripcion
    }
  }
}
</script>

<style scoped>
.card {
  background: white;
  border-radius: 10px;
  padding: 18px;
  border: 1px solid #dbe3f0;
}

.acciones {
  margin-top: 14px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

button,
a {
  padding: 10px 14px;
  border: none;
  border-radius: 6px;
  background: #1f3c88;
  color: white;
  text-decoration: none;
  cursor: pointer;
}
</style>