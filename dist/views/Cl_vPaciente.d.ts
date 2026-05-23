import { I_vPaciente } from "../interfaces/I_vPaciente.js";
export default class Cl_vPaciente implements I_vPaciente {
    private vista;
    private modal;
    private inNombre;
    private inCedula;
    private inEdad;
    private inDiaEnEmergencia;
    private inHonorarios;
    private inMontoHospitalizacion;
    private selTipo;
    private grpHonorarios;
    private grpMontoHospitalizacion;
    private btAceptar;
    private btCancelar;
    constructor();
    get nombre(): string;
    get cedula(): string;
    get tipo(): string;
    get honorarios(): number;
    get montoHospitalizacion(): number;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
    onCambiarTipo(callback: () => void): void;
    activarCampos(): void;
    mostrar(): void;
    ocultar(): void;
}
//# sourceMappingURL=Cl_vPaciente.d.ts.map