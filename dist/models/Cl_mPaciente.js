export default class Cl_mPaciente {
    _cedula = "";
    _nombre = "";
    _edadPaciente = 0;
    _diaEnEmergencia = 0;
    constructor({ cedula, nombre, edadPaciente, diaEnEmergencia }) {
        this._cedula = cedula;
        this._nombre = nombre;
        this._edadPaciente = edadPaciente;
        this._diaEnEmergencia = diaEnEmergencia;
    }
    get cedula() {
        return this._cedula;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get edadPaciente() {
        return this._edadPaciente;
    }
    set edadPaciente(edadPaciente) {
        this._edadPaciente = +edadPaciente;
    }
    get diaEnEmergencia() {
        return this._diaEnEmergencia;
    }
    set diaEnEmergencia(diaEnEmergencia) {
        this._diaEnEmergencia = +diaEnEmergencia;
    }
    medicoGuardia() {
        if (this._diaEnEmergencia === 6 || this._diaEnEmergencia === 7) {
            return 180;
        }
        else
            return 150;
    }
}
//# sourceMappingURL=Cl_mPaciente.js.map