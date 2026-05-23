import Cl_mPaciente from "./Cl_mPaciente.js";
export default class Cl_mCirugia extends Cl_mPaciente {
    private _cantidadDiasHosp;
    private _montoTotalMedicamento;
    constructor({ cedula, nombre, edadPaciente, diaEnEmergencia, cantidadDiasHosp, montoTotalMedicamento, }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
        cantidadDiasHosp: number;
        montoTotalMedicamento: number;
    });
    get cantidadDiasHosp(): number;
    set cantidadDiasHosp(cantidadDiasHosp: number);
    get montoTotalMedicamento(): number;
    set montoTotalMedicamento(montoTotalMedicamento: number);
    montoHospitalizacion(): number;
}
//# sourceMappingURL=Cl_mCirugia.d.ts.map