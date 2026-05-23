import Cl_mPaciente from "./Cl_mPaciente.js";
export default class Cl_mEmergencia extends Cl_mPaciente {
    _honorarios;
    constructor({ cedula, nombre, edadPaciente, diaEnEmergencia, honorarios }) {
        super({ cedula, nombre, edadPaciente, diaEnEmergencia });
        this._honorarios = honorarios;
    }
    get honorarios() {
        return this._honorarios;
    }
    set honorarios(honorarios) {
        this._honorarios = honorarios;
    }
    cobroHonorarios() {
        if (this._honorarios === true) {
            return "El paciente debe pagar honorarios";
        }
        else {
            return "Los honorarios referentes son de $0";
        }
    }
}
//# sourceMappingURL=Cl_mEmergencia.js.map