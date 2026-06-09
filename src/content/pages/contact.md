---
title: Contacto
description: Contáctame.
type: page
lang: es-ES
draft: false
image: null
imageAlt: null
hideTOC: false
showTOC: false
hideCoverImage: false
noIndex: false
aliases:
- contact-me
- contact-us
---
Envíame un mensaje.

<form   
  name="contact"   
  method="POST"   
  data-netlify="true"   
  netlify-honeypot="bot-field"
  action="/thank-you"  
  class="form-sleek"  
>  
  <!-- Campo oculto honeypot para protección contra spam -->  
  <input type="hidden" name="bot-field" />  
    
  <!-- Campo oculto de nombre de formulario (requerido para Netlify) -->  
  <input type="hidden" name="form-name" value="contact" />  
    
  <input   
    type="text"   
    id="name"   
    name="name"   
    required   
    class="w-full"   
    placeholder="Nombre"  
  />  
    
  <input   
    type="email"   
    id="email"   
    name="email"   
    required   
    class="w-full"   
    placeholder="Correo electrónico"  
  />  
    
  <textarea   
    id="message"   
    name="message"   
    rows="4"   
    required   
    class="w-full"   
    placeholder="Mensaje"  
  ></textarea>  
    
  <button type="submit" class="btn btn-primary w-full">  
    Enviar Mensaje  
  </button>  
</form>
