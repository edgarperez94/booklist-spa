<template>
  <section class="formulario-box">
    <h3>Agregar nuevo libro</h3>

    <form @submit.prevent="enviarFormulario">
      <div class="campo">
        <label for="titulo">Título</label>
        <input
          id="titulo"
          v-model.trim="form.titulo"
          type="text"
          placeholder="Ejemplo: Don Quijote"
          @keyup.enter="enviarFormulario"
        />
      </div>

      <div class="campo">
        <label for="autor">Autor</label>
        <input
          id="autor"
          v-model.trim="form.autor"
          type="text"
          placeholder="Nombre del autor"
        />
      </div>

      <div class="campo">
        <label for="categoria">Categoría</label>
        <select id="categoria" v-model="form.categoria">
          <option disabled value="">Selecciona una categoría</option>
          <option>Ficción</option>
          <option>Educación</option>
          <option>Tecnología</option>
          <option>Historia</option>
        </select>
      </div>

      <div class="campo">
        <label for="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          v-model.trim="form.descripcion"
          placeholder="Describe brevemente el libro"
        ></textarea>
      </div>

      <button type="submit">Agregar libro</button>
    </form>

    <div class="preview">
      <h4>Vista previa en tiempo real</h4>
      <p><strong>Título:</strong> {{ form.titulo }}</p>
      <p><strong>Autor:</strong> {{ form.autor }}</p>
      <p><strong>Categoría:</strong> {{ form.categoria }}</p>
      <p><strong>Descripción:</strong> {{ form.descripcion }}</p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'LibroFormulario',
  data() {
    return {
      form: {
        titulo: '',
        autor: '',
        categoria: '',
        descripcion: ''
      }
    }
  },
  methods: {
    enviarFormulario() {
      if (
        !this.form.titulo ||
        !this.form.autor ||
        !this.form.categoria ||
        !this.form.descripcion
      ) {
        alert('Debes completar todos los campos')
        return
      }

      this.$emit('agregar-libro', {
        id: Date.now(),
        titulo: this.form.titulo,
        autor: this.form.autor,
        categoria: this.form.categoria,
        descripcion: this.form.descripcion
      })

      this.form = {
        titulo: '',
        autor: '',
        categoria: '',
        descripcion: ''
      }
    }
  }
}
</script>

<style scoped>
.formulario-box {
  background: white;
  padding: 20px;
  border-radius: 10px;
}

.campo {
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
}

label {
  margin-bottom: 6px;
  font-weight: bold;
}

input,
select,
textarea {
  padding: 10px;
  border: 1px solid #bbb;
  border-radius: 6px;
}

textarea {
  min-height: 100px;
  resize: vertical;
}

button {
  padding: 10px 16px;
  border: none;
  background: #1f3c88;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.preview {
  margin-top: 20px;
  background: #f4f7fb;
  padding: 16px;
  border-radius: 8px;
}
</style>