// cuidados.js
// POO con JavaScript - clases para el acordeón y el contador

// =============================================
// Clase Cuidado - representa un item del acordeon
// =============================================
class Cuidado {
  constructor(titulo, icono, contenido) {
    this.titulo = titulo;
    this.icono = icono;
    this.contenido = contenido;
    this.estaAbierto = false;
  }

  // genera el HTML del acordeon
  renderizar() {
    var item = document.createElement('div');
    item.classList.add('acordeon-item');

    var tituloEl = document.createElement('div');
    tituloEl.classList.add('acordeon-titulo');
    tituloEl.innerHTML = this.icono + ' ' + this.titulo + ' <span class="flecha">▼</span>';

    var cuerpo = document.createElement('div');
    cuerpo.classList.add('acordeon-cuerpo');
    cuerpo.textContent = this.contenido;

    tituloEl.addEventListener('click', () => {
      this.toggle(tituloEl, cuerpo);
    });

    item.appendChild(tituloEl);
    item.appendChild(cuerpo);
    return item;
  }

  toggle(tituloEl, cuerpo) {
    this.estaAbierto = !this.estaAbierto;

    if (this.estaAbierto) {
      cuerpo.classList.add('visible');
      cuerpo.style.maxHeight = cuerpo.scrollHeight + 'px';
      tituloEl.classList.add('abierto');
    } else {
      cuerpo.classList.remove('visible');
      cuerpo.style.maxHeight = '0';
      tituloEl.classList.remove('abierto');
    }
  }
}

// =============================================
// Clase Acordeon - maneja la lista de cuidados
// =============================================
class Acordeon {
  constructor(contenedorId) {
    this.contenedor = document.getElementById(contenedorId);
    this.cuidados = [];
  }

  agregar(cuidado) {
    this.cuidados.push(cuidado);
  }

  renderizarTodos() {
    this.cuidados.forEach(cuidado => {
      this.contenedor.appendChild(cuidado.renderizar());
    });
  }
}

// =============================================
// Clase Contador - cuenta cuantos shih tzu tiene
// =============================================
class ContadorMascotas {
  constructor(numeroId, mensajeId, btnSumarId, btnRestarId) {
    this.cantidad = 0;
    this.numeroEl = document.getElementById(numeroId);
    this.mensajeEl = document.getElementById(mensajeId);
    this.btnSumar = document.getElementById(btnSumarId);
    this.btnRestar = document.getElementById(btnRestarId);

    this.btnSumar.addEventListener('click', () => this.sumar());
    this.btnRestar.addEventListener('click', () => this.restar());
  }

  sumar() {
    this.cantidad++;
    this.actualizar();
  }

  restar() {
    if (this.cantidad > 0) {
      this.cantidad--;
      this.actualizar();
    }
  }

  getMensaje() {
    if (this.cantidad === 0) return 'Todavía no tenés ninguno, ¡pero podría cambiar! 😄';
    if (this.cantidad === 1) return '¡Tenés uno! Seguro ya lo amás un montón. 🐶';
    if (this.cantidad === 2) return '¡Dos Shih Tzu en casa! Doble la alegría. 🐶🐶';
    return '¡Wow, ' + this.cantidad + ' Shih Tzu! Tu casa debe ser muy divertida. 🎉';
  }

  actualizar() {
    this.numeroEl.textContent = this.cantidad;
    this.mensajeEl.textContent = this.getMensaje();
  }
}

// =============================================
// Inicializar todo cuando carga la pagina
// =============================================
document.addEventListener('DOMContentLoaded', function() {

  var acordeon = new Acordeon('acordeon-container');

  acordeon.agregar(new Cuidado(
    'Pelaje y cepillado',
    '✂️',
    'El pelaje del Shih Tzu es largo y se enreda con facilidad. Lo ideal es cepillarlo todos los días o cada dos días. Si optás por el pelo corto (corte cachorro), igual hay que mantenerlo con cortes cada 6-8 semanas. Usá un cepillo de cerdas suaves y siempre empezá desde las puntas hacia arriba para no halar.'
  ));

  acordeon.agregar(new Cuidado(
    'Alimentación',
    '🍽️',
    'Dale comida de buena calidad, preferiblemente balanceada para razas pequeñas. Lo recomendado son dos comidas al día, una en la mañana y otra en la tarde. Evitá darles chocolate, uvas, cebollas o comida muy condimentada porque les hace daño. Controlá las porciones porque tienden a subir de peso.'
  ));

  acordeon.agregar(new Cuidado(
    'Baño',
    '🛁',
    'El baño debe ser cada 2 o 3 semanas. Usá champú especial para perros, nunca el de humanos. Es importante secarlos bien, sobre todo en las zonas de pliegues de la piel, porque si quedan húmedos pueden salirles hongos. Podés usar secadora en calor bajo mientras los cepillás.'
  ));

  acordeon.agregar(new Cuidado(
    'Ejercicio y paseos',
    '🌳',
    'No son perros muy activos pero sí necesitan sus paseos. Dos salidas al día de unos 20-30 minutos están bien. También les gusta jugar dentro de la casa. No los sobreexijas porque por su cara achatada pueden tener problemas para respirar si hacen mucho esfuerzo.'
  ));

  acordeon.agregar(new Cuidado(
    'Salud y veterinario',
    '🏥',
    'Llevalos al veterinario al menos una vez al año para chequeo general y vacunas. Los Shih Tzu son propensos a problemas oculares, dentales y respiratorios. Limpiá sus ojos regularmente con gasa húmeda. También hay que limpiarles los oídos cada semana para evitar infecciones.'
  ));

  acordeon.agregar(new Cuidado(
    'Sociabilización y temperamento',
    '❤️',
    'Son perros muy sociables y les gusta estar con la familia. No los dejés solos por mucho tiempo porque pueden desarrollar ansiedad por separación. Conviven bien con otros animales y con niños. Son un poco tercos para el entrenamiento pero con paciencia y premios aprenden bien.'
  ));

  acordeon.renderizarTodos();

  // Inicializar contador
  new ContadorMascotas('numero-contador', 'mensaje-contador', 'btn-sumar', 'btn-restar');

});
