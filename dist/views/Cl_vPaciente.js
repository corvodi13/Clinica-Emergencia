export default class Cl_vPaciente {
    vista;
    modal;
    inNombre;
    inCedula;
    inEdad;
    inDiaEnEmergencia;
    inHonorarios;
    inMontoHospitalizacion;
    selTipo;
    grpHonorarios;
    grpMontoHospitalizacion;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("publicacion");
        this.inNombre = document.getElementById("paciente_inNombre");
        this.inCedula = document.getElementById("paciente_inCedula");
        this.inEdad = document.getElementById("paciente_inEdad");
        this.inDiaEnEmergencia = document.getElementById("paciente_inDiaEnEmergencia");
        this.inHonorarios = document.getElementById("paciente_inHonorarios");
        this.inMontoHospitalizacion = document.getElementById("paciente_inMontoHospitalizacion");
        this.selTipo = document.getElementById("paciente_selTipo");
        this.grpHonorarios = document.getElementById("grupo_honorarios");
        this.grpMontoHospitalizacion = document.getElementById("grupo_montoHospitalizacion");
        this.btAceptar = document.getElementById("paciente_btAceptar");
        this.btCancelar = document.getElementById("paciente_btCancelar");
        const elementoModal = document.getElementById("paciente");
        this.modal = new bootstrap.Modal(elementoModal);
        this.activarCampos();
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get cedula() {
        return this.inCedula.value.trim();
    }
    get tipo() {
        return this.selTipo.value;
    }
    get honorarios() {
        return this.inHonorarios ? +this.inHonorarios.value : 0;
    }
    get montoHospitalizacion() {
        return this.inMontoHospitalizacion ? +this.inMontoHospitalizacion.value : 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    onCambiarTipo(callback) {
        this.selTipo.onchange = callback;
    }
    activarCampos() {
        if (this.tipo === "Emergencia") {
            this.grpHonorarios.hidden = false;
            this.grpMontoHospitalizacion.hidden = true;
            this.inMontoHospitalizacion.value = "0";
        }
        else {
            this.grpHonorarios.hidden = true;
            this.grpMontoHospitalizacion.hidden = false;
            this.inMontoHospitalizacion.value = "0";
        }
    }
    mostrar() {
        this.inNombre.value = "";
        this.inCedula.value = "";
        this.inDiaEnEmergencia.value = "";
        this.inMontoHospitalizacion.value = "";
        this.inHonorarios.value = "";
        this.selTipo.value = "Emergencia";
        this.activarCampos();
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=Cl_vPaciente.js.map