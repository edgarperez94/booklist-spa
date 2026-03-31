<template>
  <section>
    <h2>Lista de libros</h2>

    <LibroFormulario @agregar-libro="agregarLibro" />

    <div class="filtros">
      <div>
        <label for="filtroAutor">Filtrar por autor</label>
        <input
          id="filtroAutor"
          v-model="filtroAutor"
          type="text"
          placeholder="Escribe un autor"
        />
      </div>

      <div>
        <label for="filtroCategoria">Filtrar por categoría</label>
        <select id="filtroCategoria" v-model="filtroCategoria">
          <option value="">Todas</option>
          <option>Ficción</option>
          <option>Educación</option>
          <option>Tecnología</option>
          <option>Historia</option>
        </select>
      </div>
    </div>

    <p v-if="librosFiltrados.length === 0" class="sin-libros">
      No hay libros disponibles con ese filtro.
    </p>

    <div v-else class="grid-libros">
      <LibroCard
        v-for="libro in librosFiltrados"
        :key="libro.id"
        :libro="libro"
        @eliminar-libro="eliminarLibro"
      />
    </div>
  </section>
</template>

<script>
import LibroFormulario from '../components/LibroFormulario.vue'
import LibroCard from '../components/LibroCard.vue'
import { libros } from '../data/libros'

export default {
  name: 'ListaLibros',
  components: {
    LibroFormulario,
    LibroCard
  },
  data() {
    return {
      libros,
      filtroAutor: '',
      filtroCategoria: ''
    }
  },
  computed: {
    librosFiltrados() {
      return this.libros.filter((libro) => {
        const coincideAutor = libro.autor
          .toLowerCase()
          .includes(this.filtroAutor.toLowerCase())

        const coincideCategoria =
          this.filtroCategoria === '' ||
          libro.categoria === this.filtroCategoria

        return coincideAutor && coincideCategoria
      })
    }
  },
  methods: {
    agregarLibro(nuevoLibro) {
      this.libros.push(nuevoLibro)
    },
    eliminarLibro(id) {
      const indice = this.libros.findIndex((libro) => libro.id === id)
      if (indice !== -1) {
        this.libros.splice(indice, 1)
      }
    }
  }
}
</script>

<style scoped>
.filtros {
  margin: 24px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  background: white;
  padding: 20px;
  border-radius: 10px;
}

.filtros label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
}

.filtros input,
.filtros select {
  width: 100%;
  padding: 10px;
  border: 1px solid #bbb;
  border-radius: 6px;
}

.grid-libros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.sin-libros {
  background: #fff3cd;
  padding: 14px;
  border-radius: 8px;
}
</style>