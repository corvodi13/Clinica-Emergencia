import Cl_mCirugia from "./Cl_mCirugia.js";
import Cl_mEmergencia from "./Cl_mEmergencia.js";
export default class Cl_mClinica {
    acumTotalCancelar = 0;
    acumMedicoGuardia = 0;
    contPacientes = 0;
    contPacienteCirugia = 0;
    procesarPaciente(p) {
        const medGuardia = p.medicoGuardia();
        this.contPacientes++;
        this.acumMedicoGuardia += medGuardia;
        if (p instanceof Cl_mCirugia) {
            this.contPacienteCirugia++;
        }
        else if (p instanceof Cl_mEmergencia) {
        }
    }
    montoTotalCancelar() {
        return this.acumTotalCancelar;
    }
    montoMedicoGuardia() {
        return this.acumMedicoGuardia;
    }
    porcentajePacientesCirugia() {
        if (this.contPacientes == 0)
            return 0;
        return (this.contPacienteCirugia / this.contPacientes) * 100;
    }
}
//# sourceMappingURL=Cl_mClinica.js.map