/**
 * ============================================================================
 *  TABLERO DE CONTROL DEL CLIENTE (config.js)
 *  Editá únicamente este archivo para personalizar cada cliente nuevo.
 * ============================================================================
 */
window.APP_CONFIG = {
  // Plan contratado: "base" | "celular" | "multicurso"
  plan: "base",

  // Tema visual (elegí 1 de los 5 modelos):
  // "dark-pro" | "clean-light" | "luxury-gold" | "warm-craft" | "vibrant-pop"
  tema: "dark-pro",

  // true = muestra una barra superior para probar los 5 temas en vivo con el cliente.
  // false = modo producción (también podés activarlo temporalmente agregando ?demo=1 a la URL).
  modoDemoTemas: true,

  // URL de la Web App publicada en Google Apps Script (termina en /exec)
  apiUrl: "PEGA_AQUI_TU_URL_DE_APPS_SCRIPT",

  // Identidad visual del cliente
  marca: {
    badge: "ACCESO EXCLUSIVO",
    nombre: "Nombre del Profesional",
    subtitulo: "Curso Oficial On-Demand",
    slogan: "✨ Aprendé técnicas profesionales a tu ritmo",

    // Foto de perfil: guardá la imagen como frontend/assets/avatar.jpg
    // Si no ponés foto o el archivo no existe, se muestran las iniciales automáticamente.
    avatarUrl: "assets/avatar.jpg",

    // Fondo personalizado opcional (ej: "assets/fondo.jpg"). Dejalo vacío "" para usar el fondo del tema.
    fondoImagenUrl: "",

    // Redes opcionales (dejá vacío "" las que no quieras mostrar)
    instagram: "https://instagram.com/",
    whatsapp: "",

    // Texto de ayuda al pie
    textoPie: "¿Tenés problemas con tu código? Contactanos."
  },

  // Textos del formulario (opcional personalizar)
  textos: {
    placeholderNombre: "Tu nombre y apellido",
    placeholderEmail: "tu.correo@gmail.com",
    ayudaEmail: "Usá tu cuenta de Gmail para habilitar el acceso inmediato en Google Drive.",
    botonCanjear: "Desbloquear acceso al curso",
    tituloExito: "¡Acceso habilitado!",
    descripcionExito: "Ya podés ingresar a todo el material desde tu Google Drive.",
    botonDrive: "Abrir carpeta del curso"
  }
};
