import Cl_mPaciente from "./Cl_mPaciente.js";
import Cl_mCirugia from "./Cl_mCirugia.js";
import Cl_mEmergencia from "./Cl_mEmergencia.js";

export default class Cl_mClinica {
    private acumTotalCancelar: number = 0;
    private acumMedicoGuardia: number = 0;
    private contPacientes: number = 0;
    private contPacienteCirugia: number = 0;

    procesarPaciente(p: Cl_mPaciente): void{
        const medGuardia = p.medicoGuardia();
        this.contPacientes++;
        this.acumMedicoGuardia += medGuardia;
        if(p instanceof Cl_mCirugia){
            this.contPacienteCirugia++;
            
        } else if(p instanceof Cl_mEmergencia){
            
        }
    }

    montoTotalCancelar(): number{
        return this.acumTotalCancelar;
    }

    montoMedicoGuardia(): number{
        return this.acumMedicoGuardia;
    }

    porcentajePacientesCirugia(): number{
        if(this.contPacientes == 0) return 0;
        return (this.contPacienteCirugia / this.contPacientes) * 100;
    }
}