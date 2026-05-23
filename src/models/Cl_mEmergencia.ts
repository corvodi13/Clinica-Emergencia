import Cl_mPaciente from "./Cl_mPaciente.js";

export default class Cl_mEmergencia extends Cl_mPaciente {
    private _honorarios: boolean;

    constructor({
        cedula,
        nombre,
        edadPaciente,
        diaEnEmergencia,
        honorarios
    }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
        honorarios: boolean;
    }) {
        super({cedula, nombre, edadPaciente, diaEnEmergencia});
        this._honorarios = honorarios;
    }

    get honorarios(): boolean {
        return this._honorarios;
    } set honorarios(honorarios: boolean) {
        this._honorarios = honorarios;
    }
    
    cobroHonorarios(): any{
        if(this._honorarios === true){
            return "El paciente debe pagar honorarios";
        } else {
            return "Los honorarios referentes son de $0";
        }
    }
}
