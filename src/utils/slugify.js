/**
 * Convierte un texto en un slug válido para URLs.
 * Ej: "Tecnología" -> "tecnologia"
 * Ej: "Ciencia Ficción" -> "ciencia-ficcion"
 */
export function slugify(text) {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}
