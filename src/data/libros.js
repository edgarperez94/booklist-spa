import { reactive } from 'vue'

export const libros = reactive([
  {
    id: 1,
    titulo: 'El Principito',
    autor: 'Antoine de Saint-Exupéry',
    categoria: 'Ficción',
    descripcion: 'Un clásico breve sobre amistad, amor y sentido de la vida.'
  },
  {
    id: 2,
    titulo: 'Clean Code',
    autor: 'Robert C. Martin',
    categoria: 'Tecnología',
    descripcion: 'Buenas prácticas para escribir código claro y mantenible.'
  },
  {
    id: 3,
    titulo: 'Hábitos Atómicos',
    autor: 'James Clear',
    categoria: 'Educación',
    descripcion: 'Libro sobre mejora personal y construcción de hábitos.'
  }
])