import { I_vPaciente } from "../interfaces/I_vPaciente.js";

declare var bootstrap: any;

export default class Cl_vPaciente implements I_vPaciente {
    private vista: HTMLElement;
    private modal: any;

    private inNombre: HTMLInputElement;
    private inCedula: HTMLInputElement;
    private inEdad: HTMLInputElement;
    private inDiaEnEmergencia: HTMLInputElement;
    private inHonorarios: HTMLInputElement;
    private inMontoHospitalizacion: HTMLInputElement;

    private selTipo: HTMLSelectElement;

    private grpHonorarios: HTMLElement;
    private grpMontoHospitalizacion: HTMLElement;

    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;

    constructor() {
        this.vista = document.getElementById("publicacion") as HTMLElement;
        this.inNombre = document.getElementById("paciente_inNombre") as HTMLInputElement;
        this.inCedula = document.getElementById("paciente_inCedula") as HTMLInputElement;
        this.inEdad = document.getElementById("paciente_inEdad") as HTMLInputElement;
        this.inDiaEnEmergencia = document.getElementById("paciente_inDiaEnEmergencia") as HTMLInputElement;
        this.inHonorarios = document.getElementById("paciente_inHonorarios") as HTMLInputElement;
        this.inMontoHospitalizacion = document.getElementById("paciente_inMontoHospitalizacion") as HTMLInputElement;
        this.selTipo = document.getElementById("paciente_selTipo") as HTMLSelectElement;
        this.grpHonorarios = document.getElementById("grupo_honorarios") as HTMLElement;
        this.grpMontoHospitalizacion = document.getElementById("grupo_montoHospitalizacion") as HTMLElement;
        this.btAceptar = document.getElementById("paciente_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("paciente_btCancelar") as HTMLButtonElement;
        
        const elementoModal = document.getElementById("paciente");
        this.modal = new bootstrap.Modal(elementoModal);
        this.activarCampos();
    }
    
    get nombre(): string {
        return this.inNombre.value.trim();
    }
    get cedula(): string {
        return this.inCedula.value.trim();
    }
    get tipo(): string {
        return this.selTipo.value;
    }
    get honorarios(): number {
        return this.inHonorarios ? +this.inHonorarios.value : 0;
    }
    get montoHospitalizacion(): number {
        return this.inMontoHospitalizacion ? +this.inMontoHospitalizacion.value : 0;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }
    onCambiarTipo(callback: () => void): void {
        this.selTipo.onchange = callback;
    }

    activarCampos(): void {
        if (this.tipo === "Emergencia") {
            this.grpHonorarios.hidden = false;
            this.grpMontoHospitalizacion.hidden = true;
            this.inMontoHospitalizacion.value = "0";
        } else {
            this.grpHonorarios.hidden = true;
            this.grpMontoHospitalizacion.hidden = false;
            this.inMontoHospitalizacion.value = "0";
        }
    }   

    mostrar(): void {
        this.inNombre.value = "";
        this.inCedula.value = "";
        this.inDiaEnEmergencia.value = "";
        this.inMontoHospitalizacion.value = "";
        this.inHonorarios.value = "";
        this.selTipo.value = "Emergencia";
        this.activarCampos();
        this.modal.show();
    }
    ocultar(): void {
        this.modal.hide();
    }
}
