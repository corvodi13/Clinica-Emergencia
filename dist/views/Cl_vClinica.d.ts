import { I_vClinica } from "../interfaces/I_vClinica.js";
export default class Cl_vClinica implements I_vClinica {
    private btNuevoPaciente;
    private lblCedula;
    private lblMontoTotalCancelar;
    private lblMedicoGuardia;
    private lblPorcentajePacientesCirugia;
    private lblPacientes;
    constructor();
    onNuevaPublicacion(callback: () => void): void;
    reportar({ cedula, montoTotalCancerlar, medicoGuardia, porcentajePacientesCirugia, }: {
        cedula: string;
        montoTotalCancerlar: number;
        medicoGuardia: number;
        porcentajePacientesCirugia: number;
    }): void;
    agregarPaciente({ cedula, nombre, edadPaciente, diaEnEmergencia, tipo, }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
        tipo: string;
    }): void;
}
//# sourceMappingURL=Cl_vClinica.d.ts.map