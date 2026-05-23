import { I_vClinica } from "../interfaces/I_vClinica.js";

export default class Cl_vClinica implements I_vClinica {
    private btNuevoPaciente: HTMLButtonElement;
    private lblCedula: HTMLElement;
    private lblMontoTotalCancelar: HTMLElement;
    private lblMedicoGuardia: HTMLElement;
    private lblPorcentajePacientesCirugia: HTMLElement;
    private lblPacientes: HTMLElement;

    constructor() {
        this.btNuevoPaciente = document.getElementById("body_btNuevoPaciente") as HTMLButtonElement;
        this.lblCedula = document.getElementById("body_lblCedula") as HTMLElement;
        this.lblMontoTotalCancelar = document.getElementById("body_lblMontoTotalCancelar") as HTMLElement;
        this.lblMedicoGuardia = document.getElementById("body_lblMedicoGuardia") as HTMLElement;
        this.lblPorcentajePacientesCirugia = document.getElementById("body_lblPorcentajePacientesCirugia") as HTMLElement;
        this.lblPacientes = document.getElementById("body_lblPacientes") as HTMLElement
    }
        
        onNuevoPaciente(callback: () => void): void {
            this.btNuevoPaciente.onclick = callback;
        }
        
        reportar({
            cedula,
            montoTotalCancelar,
            medicoGuardia,
            porcentajePacientesCirugia,
        }: {
            cedula: string,
            montoTotalCancelar: number,
            medicoGuardia: number,
            porcentajePacientesCirugia: number,
        }): void {
            this.lblCedula.innerHTML = cedula;
            this.lblMontoTotalCancelar.innerHTML = `${montoTotalCancelar.toFixed(2)}`;
            this.lblMedicoGuardia.innerHTML = `${medicoGuardia.toFixed(2)}`;
            this.lblPorcentajePacientesCirugia.innerHTML =`${porcentajePacientesCirugia.toFixed(2)}` 
        }
        
        agregarPaciente({
            cedula,
            nombre,
            edadPaciente,
            diaEnEmergencia,
            tipo,
        }: {
            cedula: string;
            nombre: string;
            edadPaciente: number;
            diaEnEmergencia: number;
            tipo: string;
        }): void {
            this.lblPacientes.innerHTML += `
            <tr>
            <td>${cedula}</td>
            <td>${nombre}</td>
            <td>${edadPaciente}</td>
            <td>${diaEnEmergencia}</td>
            <td>${tipo}</td>
        </tr>
        `;
    }
}