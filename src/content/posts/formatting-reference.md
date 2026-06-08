---
title: Referencia de Formato
date: 2025-09-07
description: Explora todo el markdown, markdown extendido y otras características disponibles en este tema de blog. Para embeds específicos de Obsidian, revisa el post de embeds de Obsidian.
tags:
  - markdown
  - formato
  - tutorial
  - referencia
  - meta
  - blog
image: "[[attachments/mountains.png]]"
imageAlt: Montañas y agua.
imageOG: false
hideCoverImage: false
hideTOC: false
targetKeyword:
draft: false
---
Este post demuestra todas las características de markdown, markdown extendido y otros embeds disponibles en Astro Modular. Úsalo tanto como guía de referencia como muestra de lo que es posible.

## Formato Básico

### Énfasis de Texto

- **Texto en negrita** usando `**negrita**` o `__negrita__`
- *Texto en cursiva* usando `*cursiva*` o `_cursiva_`
- ***Negrita y cursiva*** usando `***texto***`
- ~~Tachado~~ usando `~~texto~~`
- ==Texto resaltado== usando `==texto==`
- `Código en línea` usando comillas invertidas

### Encabezados

# Encabezado 1
## Encabezado 2
### Encabezado 3
#### Encabezado 4
##### Encabezado 5
###### Encabezado 6

```markdown
# Encabezado 1
## Encabezado 2
### Encabezado 3
#### Encabezado 4
##### Encabezado 5
###### Encabezado 6
```

## Callouts y Admoniciones

Nuestro tema soporta callouts estilo Obsidian con iconos y estilos apropiados. Cada tipo de callout tiene su propio esquema de colores e icono Lucide correspondiente.

### Callouts Básicos

> [!note]
> Este es un callout de nota. Úsalo para información general que los lectores deben conocer.

> [!tip]
> Este es un callout de consejo. Perfecto para sugerencias útiles y mejores prácticas.

> [!important]
> Este es un callout importante. Úsalo para resaltar información crítica.

> [!warning]
> Este es un callout de advertencia. Úsalo para alertar a los lectores sobre problemas potenciales.

> [!caution]
> Este es un callout de precaución. Úsalo para situaciones peligrosas o riesgosas.

### Títulos Personalizados

> [!note] Título de Nota Personalizado
> Puedes personalizar el título de cualquier callout agregando texto después del tipo de callout.

> [!tip] Consejo Profesional
> Los títulos personalizados te ayudan a proporcionar más contexto para tus callouts.

### Callouts Plegables

Puedes hacer que los callouts sean plegables agregando `+` (expandido por defecto) o `-` (colapsado por defecto) después del tipo de callout:

> [!note]+ Expandido por Defecto
> Este callout comienza expandido y puede colapsarse haciendo clic en el botón de alternancia o en el título.

> [!warning]- Colapsado por Defecto
> Este callout comienza colapsado y puede expandirse haciendo clic en el botón de alternancia o en el título.

> [!tip]+ Plegable con Título Personalizado
> Puedes combinar la funcionalidad plegable con títulos personalizados para más control sobre la organización de tu contenido.

### Tipos de Callouts Extendidos

> [!info]
> Los callouts de información proporcionan contexto adicional o detalles.

> [!success]
> Los callouts de éxito resaltan resultados positivos o logros.

> [!question]
> Los callouts de pregunta pueden usarse para plantear preguntas o resaltar áreas de incertidumbre.

> [!example]
> Los callouts de ejemplo son perfectos para mostrar ejemplos de código o demostraciones.

> [!quote]
> Los callouts de cita pueden usarse para resaltar citas importantes o referencias.

### Callouts con Formato

> [!example]
> Puedes usar sintaxis de markdown en el contenido del callout como *cursivas*, **texto en negrita**, o [enlaces](posts/formatting-reference.md#Contenido%20Multimedia).

## Contenido Multimedia

### Imágenes

#### Imagen Única Con Leyenda

![Montañas](/posts/attachments/mountains.png)
*Foto de [Antoine Rault](https://unsplash.com/@antoinerault?utm_source=Obsidian%20Image%20Inserter%20Plugin&utm_medium=referral) en [Unsplash](https://unsplash.com/?utm_source=Obsidian%20Image%20Inserter%20Plugin&utm_medium=referral)*

#### Diseños de Múltiples Imágenes

Este tema organiza automáticamente las imágenes consecutivas en diseños de cuadrícula responsiva según el número de imágenes. Las imágenes pueden colocarse juntas sin líneas vacías entre ellas para crear estos diseños.

**Dos Imágenes Lado a Lado**

![Paisaje de montaña](attachments/mountain-landscape.jpg)
![Vista del océano](attachments/ocean-view.jpg)

**Tres Imágenes en una Fila**

![Camino del bosque](attachments/forest-path.jpg)
![Atardecer del desierto](attachments/desert-sunset.jpg)
![Horizonte de la ciudad](attachments/city-skyline.jpg)

**Cuatro Imágenes en una Fila**

![Paisaje invernal](attachments/winter-landscape.jpg)
![Flores de primavera](attachments/spring-flowers.jpg)
![Playa de verano](attachments/summer-beach.jpg)
![Hojas de otoño](attachments/autumn-leaves.jpg)

**Cómo Usar Múltiples Imágenes / Galería**

Simplemente coloca múltiples imágenes juntas sin líneas vacías entre ellas:

```markdown
![Imagen 1](image1.jpg)
![Imagen 2](image2.jpg)
![Imagen 3](image3.jpg)
```

En dispositivos móviles, todos los diseños cambian a una sola columna para mejor legibilidad.

### Imágenes Enlazadas

[![Montañas](/posts/attachments/mountains.png)](https://obsidian.md)

```
[![Montañas](/posts/attachments/mountains.png)](https://obsidian.md)
```

## Listas

### Listas No Ordenadas

- Primer elemento
- Segundo elemento
  - Elemento anidado
  - Otro elemento anidado
    - Elemento profundamente anidado
- Tercer elemento

### Listas Ordenadas

1. Primer paso
2. Segundo paso
   1. Sub-paso A
   2. Sub-paso B
      1. Sub-sub-paso
3. Tercer paso

### Listas de Tareas

- [x] Tarea completada
- [ ] Tarea incompleta
- [x] Otra tarea completada
  - [ ] Tarea incompleta anidada
  - [x] Tarea completada anidada
- [ ] Tarea incompleta final

## Enlaces y Referencias

### Enlaces Externos

Aquí hay un [enlace externo](https://obsidian.md).

### Enlaces Internos

Puedes crear enlaces internos usando doble corchete (wikilinks) o con markdown estándar.

Por ejemplo: [[guia-de-inicio|Guía de Inicio]] o [Guía de Bóveda de Obsidian de Astro Suite (Astro Modular)](vault-cms-guide.md).

```markdown
Por ejemplo: [[guia-de-inicio|Guía de Inicio]] o [Demo de Embeds de Obsidian](obsidian-embeds-demo).
```

Aquí hay un enlace interno con un ancla: [[sample-folder-based-post/index#Beneficios del Enfoque Basado en Carpetas|Beneficios del Enfoque Basado en Carpetas]]

Aquí está el mismo enlace interno con un ancla formateado de 4 maneras diferentes (tanto la sintaxis de Obsidian como la estándar de Astro funcionan):

[Elige Tu Flujo de Trabajo](posts/guia-de-inicio.md#Elige%20Tu%20Flujo%20de%20Trabajo)
[Elige Tu Flujo de Trabajo](posts/guia-de-inicio#Elige%20Tu%20Flujo%20de%20Trabajo)
[[posts/guia-de-inicio#Elige Tu Flujo de Trabajo|Elige Tu Flujo de Trabajo]]
[Elige Tu Flujo de Trabajo](/posts/guia-de-inicio#elige-tu-flujo-de-trabajo)


Aquí hay un enlace relativo: [Demo de Embeds de Obsidian](obsidian-embeds-demo.md)

### Enlaces de Referencia

Este es un [enlace de referencia][1] y este es otro [enlace de referencia][markdown].

[1]: https://example.com
[markdown]: https://daringfireball.net/projects/markdown/

## Bloques de Código

### Código en Línea

Usa `const variable = 'valor'` para fragmentos de código en línea.

### JavaScript

```javascript
function saludarUsuario(nombre) {
  console.log(`¡Hola, ${nombre}!`);
  return `Bienvenido a nuestro blog, ${nombre}`;
}

const usuario = "Desarrollador";
saludarUsuario(usuario);
```

### Python

```python
def calcular_fibonacci(n):
    """Calcular el enésimo número de Fibonacci."""
    if n <= 1:
        return n
    return calcular_fibonacci(n-1) + calcular_fibonacci(n-2)

# Ejemplo de uso
for i in range(10):
    print(f"F({i}) = {calcular_fibonacci(i)}")
```

### CSS

```css
.button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  color: white;
  padding: 12px 24px;
  transition: transform 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
}
```

### Bash/Shell

```bash
#!/bin/bash
echo "Configurando entorno de desarrollo..."

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

echo "Servidor de desarrollo iniciado en http://localhost:3000"
```

## Tablas

### Tablas Básicas

| Característica   | Soportado | Notas                           |
| ---------------- | --------- | ------------------------------- |
| Markdown         | ✅         | Soporte completo de CommonMark  |
| Wikilinks        | ✅         | Doble corchete estilo Obsidian  |
| Callouts         | ✅         | Múltiples tipos con iconos      |
| Matemáticas      | ✅         | Matemáticas LaTeX con renderizado KaTeX |
| Diagramas        | ✅         | Soporte de diagramas Mermaid    |

### Tablas Avanzadas

| Lenguaje | Caso de Uso | Rendimiento | Curva de Aprendizaje |
|----------|-------------|-------------|----------------------|
| JavaScript | Desarrollo Web | ⭐⭐⭐⭐ | Fácil |
| Python | Ciencia de Datos | ⭐⭐⭐ | Fácil |
| Rust | Programación de Sistemas | ⭐⭐⭐⭐⭐ | Difícil |
| Go | Servicios Backend | ⭐⭐⭐⭐ | Medio |

## Citas en Bloque

### Citas Simples

> La mejor manera de predecir el futuro es inventarlo.
> — Alan Kay

### Citas Anidadas

> Esta es una cita de nivel superior.
> 
> > Esta es una cita anidada dentro de la primera cita.
> > 
> > > Y esta es una cita anidada aún más profundamente.
> 
> De vuelta al nivel superior.

## Reglas Horizontales

Puedes crear reglas horizontales usando tres guiones:

---

O tres asteriscos:

***

O tres guiones bajos:

___

## Elementos HTML

Puedes usar HTML directamente. Aquí hay algunos ejemplos:

<details>
<summary>Clic para expandir</summary>

Este contenido está oculto por defecto y puede expandirse haciendo clic en el resumen.

</details>

<small>Texto pequeño para letra menuda</small>

<sup>Superíndice</sup>

<sub>Subíndice</sub>

### Atajos de Teclado

Presiona <kbd>Ctrl</kbd> + <kbd>C</kbd> para copiar y <kbd>Ctrl</kbd> + <kbd>V</kbd> para pegar.

Usa <kbd>Cmd</kbd> + <kbd>K</kbd> para abrir la paleta de comandos.

### Caracteres Especiales y Símbolos

- Copyright: ©
- Marca Registrada: ™
- Registrado: ®
- Flechas: ← ↑ → ↓ ↔ ↕
- Símbolos: ★ ☆ ♠ ♣ ♥ ♦
- Moneda: $ € £ ¥

### Botones

Estos botones usan tu paleta de colores existente y se adaptan perfectamente a los temas claro/oscuro. Envuélvelos en enlaces internos o externos si lo prefieres:

<div class="btn-group my-8">
  <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-primary">Acción Primaria</button></a>
  <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-secondary">Secundaria</button></a>
    <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-outline">Contorno</button></a>
      <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-ghost">Sutil</button></a>
</div>

```html
<div class="btn-group-center my-8">
  <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-primary">Acción Primaria</button></a>
  <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-secondary">Secundaria</button></a>
    <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-outline">Contorno</button></a>
      <a href="https://google.com" class="no-styling no-underline" target="_blank"><button class="btn btn-ghost">Sutil</button></a>
</div>
```


## Funciona con Obsidian

Todas estas opciones de formato también deberían aparecer en Obsidian, con algunas diferencias dependiendo del tema que uses.

### Referencia Rápida

- **Negrita**: `**texto**` o `__texto__`
- **Cursiva**: `*texto*` o `_texto_`
- **Código**: `` `código` ``
- **Resaltado:** `==texto==`
- **Enlaces**: `[texto](url)` o `[[wikilink]]`
- **Imágenes**: `![alt](url)`
- **Listas**: `-` o `1.` para ordenadas
- **Tareas**: `- [ ]` y `- [x]`
- **Tablas**: Usa `|` para separar columnas
- **Citas**: Inicia líneas con `>`
- **Callouts**: `> [!TIPO]`
- **Regla horizontal**: `---`

Lectura adicional: [Demo de Embeds de Obsidian](posts/obsidian-embeds-demo.md)
