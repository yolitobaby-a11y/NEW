"use strict";
// contacto.ts
// POO con TypeScript - validación del formulario de contacto
// Clase que representa un campo del formulario
class Campo {
    constructor(campo) {
        this.inputEl = document.getElementById(campo.inputId);
        this.grupoEl = document.getElementById(campo.grupoId);
        this.reglaValidacion = campo.validar;
    }
    getValor() {
        return this.inputEl.value.trim();
    }
    esValido() {
        return this.reglaValidacion(this.getValor());
    }
    marcarInvalido() {
        this.grupoEl.classList.add('invalido');
    }
    limpiarError() {
        this.grupoEl.classList.remove('invalido');
    }
}
// Clase principal del formulario
class FormularioContacto {
    constructor() {
        this.campos = [
            new Campo({
                inputId: 'nombre',
                grupoId: 'grupo-nombre',
                validar: (v) => v.length >= 2
            }),
            new Campo({
                inputId: 'email',
                grupoId: 'grupo-email',
                validar: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
            }),
            new Campo({
                inputId: 'tema',
                grupoId: 'grupo-tema',
                validar: (v) => v !== ''
            }),
            new Campo({
                inputId: 'mensaje',
                grupoId: 'grupo-mensaje',
                validar: (v) => v.length >= 10
            })
        ];
        this.init();
    }
    init() {
        var btnEnviar = document.getElementById('btn-enviar');
        btnEnviar.addEventListener('click', () => this.enviar());
    }
    validarTodos() {
        var todoOk = true;
        this.campos.forEach((campo) => {
            campo.limpiarError();
            if (!campo.esValido()) {
                campo.marcarInvalido();
                todoOk = false;
            }
        });
        return todoOk;
    }
    getDatos() {
        return {
            nombre: document.getElementById('nombre').value.trim(),
            email: document.getElementById('email').value.trim(),
            tema: document.getElementById('tema').value,
            mensaje: document.getElementById('mensaje').value.trim()
        };
    }
    enviar() {
        if (this.validarTodos()) {
            var datos = this.getDatos();
            console.log('Formulario enviado:', datos);
            var mensajeOk = document.getElementById('mensaje-ok');
            mensajeOk.style.display = 'block';
            // limpiar campos
            ['nombre', 'email', 'mensaje'].forEach((id) => {
                document.getElementById(id).value = '';
            });
            document.getElementById('tema').value = '';
        }
    }
}
// inicializar cuando carga
document.addEventListener('DOMContentLoaded', function () {
    new FormularioContacto();
});
