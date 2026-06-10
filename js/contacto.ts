// contacto.ts
// POO con TypeScript - validación del formulario de contacto

// Interfaz para los datos del formulario
interface DatosFormulario {
  nombre: string;
  email: string;
  tema: string;
  mensaje: string;
}

// Interfaz para un campo del formulario
interface CampoFormulario {
  inputId: string;
  grupoId: string;
  validar: (valor: string) => boolean;
}

// Clase que representa un campo del formulario
class Campo {
  private inputEl: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  private grupoEl: HTMLElement;
  private reglaValidacion: (valor: string) => boolean;

  constructor(campo: CampoFormulario) {
    this.inputEl = document.getElementById(campo.inputId) as HTMLInputElement;
    this.grupoEl = document.getElementById(campo.grupoId) as HTMLElement;
    this.reglaValidacion = campo.validar;
  }

  getValor(): string {
    return this.inputEl.value.trim();
  }

  esValido(): boolean {
    return this.reglaValidacion(this.getValor());
  }

  marcarInvalido(): void {
    this.grupoEl.classList.add('invalido');
  }

  limpiarError(): void {
    this.grupoEl.classList.remove('invalido');
  }
}

// Clase principal del formulario
class FormularioContacto {
  private campos: Campo[];

  constructor() {
    this.campos = [
      new Campo({
        inputId: 'nombre',
        grupoId: 'grupo-nombre',
        validar: (v: string) => v.length >= 2
      }),
      new Campo({
        inputId: 'email',
        grupoId: 'grupo-email',
        validar: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      }),
      new Campo({
        inputId: 'tema',
        grupoId: 'grupo-tema',
        validar: (v: string) => v !== ''
      }),
      new Campo({
        inputId: 'mensaje',
        grupoId: 'grupo-mensaje',
        validar: (v: string) => v.length >= 10
      })
    ];

    this.init();
  }

  private init(): void {
    var btnEnviar = document.getElementById('btn-enviar') as HTMLButtonElement;
    btnEnviar.addEventListener('click', () => this.enviar());
  }

  private validarTodos(): boolean {
    var todoOk: boolean = true;

    this.campos.forEach((campo: Campo) => {
      campo.limpiarError();
      if (!campo.esValido()) {
        campo.marcarInvalido();
        todoOk = false;
      }
    });

    return todoOk;
  }

  private getDatos(): DatosFormulario {
    return {
      nombre: (document.getElementById('nombre') as HTMLInputElement).value.trim(),
      email: (document.getElementById('email') as HTMLInputElement).value.trim(),
      tema: (document.getElementById('tema') as HTMLSelectElement).value,
      mensaje: (document.getElementById('mensaje') as HTMLTextAreaElement).value.trim()
    };
  }

  enviar(): void {
    if (this.validarTodos()) {
      var datos: DatosFormulario = this.getDatos();
      console.log('Formulario enviado:', datos);

      var mensajeOk = document.getElementById('mensaje-ok') as HTMLElement;
      mensajeOk.style.display = 'block';

      // limpiar campos
      ['nombre', 'email', 'mensaje'].forEach((id: string) => {
        (document.getElementById(id) as HTMLInputElement).value = '';
      });
      (document.getElementById('tema') as HTMLSelectElement).value = '';
    }
  }
}

// inicializar cuando carga
document.addEventListener('DOMContentLoaded', function() {
  new FormularioContacto();
});
