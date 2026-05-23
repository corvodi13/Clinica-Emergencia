export default class Cl_vClinica {
    btNuevoPaciente;
    lblCedula;
    lblMontoTotalCancelar;
    lblMedicoGuardia;
    lblPorcentajePacientesCirugia;
    lblPacientes;
    constructor() {
        this.btNuevoPaciente = document.getElementById("body_btNuevoPaciente");
        this.lblCedula = document.getElementById("body_lblCedula");
        this.lblMontoTotalCancelar = document.getElementById("body_lblMontoTotalCancelar");
        this.lblMedicoGuardia = document.getElementById("body_lblMedicoGuardia");
        this.lblPorcentajePacientesCirugia = document.getElementById("body_lblPorcentajePacientesCirugia");
        this.lblPacientes = document.getElementById("body_lblPacientes");
    }
    onNuevaPublicacion(callback) {
        this.btNuevoPaciente.onclick = callback;
    }
    reportar({ cedula, montoTotalCancerlar, medicoGuardia, porcentajePacientesCirugia, }) {
        this.lblCedula.innerHTML = cedula;
        this.lblMontoTotalCancelar.innerHTML = `${montoTotalCancerlar.toFixed(2)}`;
        this.lblMedicoGuardia.innerHTML = `${medicoGuardia.toFixed(2)}`;
        this.lblPorcentajePacientesCirugia.innerHTML = `${porcentajePacientesCirugia.toFixed(2)}`;
    }
    agregarPaciente({ cedula, nombre, edadPaciente, diaEnEmergencia, tipo, }) {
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
//# sourceMappingURL=Cl_vClinica.js.map