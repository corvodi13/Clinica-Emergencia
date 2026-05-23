import type { I_vPaciente } from "../interfaces/I_vPaciente.js";
import Cl_mPaciente from "../models/Cl_mPaciente.js";
import Cl_mCirugia from "../models/Cl_mCirugia.js";
import Cl_mEmergencia from "../models/Cl_mEmergencia.js";

export default class Cl_cPaciente{
    private vista: I_vPaciente;
    private callback!: (paciente: Cl_mPaciente | null) => void;

    constructor(vista: I_vPaciente) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCambiarTipo(() => this.cambiarTipoOnChange());
    }

    solicitarPaciente(callback: (paciente: Cl_mPaciente | null) => void,): void {
        this.callback = callback;
        this.vista.mostrar();
    }

    private cambiarTipoOnChange(): void {
        this.vista.activarCampos();
    }
    
    private btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }
    
    private btAceptarOnClick(): void {
        if (this.vista.tipo === "Emergencia") {
            this.callback(
                new Cl_mEmergencia({
                    nombre: this.vista.nombre,
                    cedula: this.vista.cedula,
                    edadPaciente: this.vista.edadPaciente,
                    diaEnEmergencia: this.vista.diaEnEmergencia,
                    honorarios: this.vista.honorarios,
                }),
            );
        } else {
            this.callback(
                new Cl_mCirugia({
                    nombre: this.vista.nombre,
                    cedula: this.vista.cedula,
                    edadPaciente: this.vista.edadPaciente,
                    diaEnEmergencia: this.vista.diaEnEmergencia,
                    cantidadDiasHosp: this.vista.cantidadDiasHosp,
                    montoTotalMedicamento: this.vista.montoTotalMedicamento,
                }),
            );
        }
        
        this.vista.ocultar();
    }
}






