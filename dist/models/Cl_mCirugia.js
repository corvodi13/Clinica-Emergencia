import Cl_mPaciente from "./Cl_mPaciente.js";
export default class Cl_mCirugia extends Cl_mPaciente {
    _cantidadDiasHosp = 0;
    _montoTotalMedicamento = 0;
    constructor({ cedula, nombre, edadPaciente, diaEnEmergencia, cantidadDiasHosp, montoTotalMedicamento, }) {
        super({ cedula, nombre, edadPaciente, diaEnEmergencia });
        this._cantidadDiasHosp = cantidadDiasHosp;
        this._montoTotalMedicamento = montoTotalMedicamento;
    }
    get cantidadDiasHosp() {
        return this._cantidadDiasHosp;
    }
    set cantidadDiasHosp(cantidadDiasHosp) {
        this._cantidadDiasHosp = +cantidadDiasHosp;
    }
    get montoTotalMedicamento() {
        return this._montoTotalMedicamento;
    }
    set montoTotalMedicamento(montoTotalMedicamento) {
        this._montoTotalMedicamento = +montoTotalMedicamento;
    }
    montoHospitalizacion() {
        return this._cantidadDiasHosp * 300;
    }
}
//# sourceMappingURL=Cl_mCirugia.js.map