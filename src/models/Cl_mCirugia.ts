import Cl_mPaciente from "./Cl_mPaciente.js";

export default class Cl_mCirugia extends Cl_mPaciente{
    private _cantidadDiasHosp: number = 0;
    private _montoTotalMedicamento: number = 0;

    constructor({
        cedula,
        nombre,
        edadPaciente,
        diaEnEmergencia,
        cantidadDiasHosp, 
        montoTotalMedicamento, 
    }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
        cantidadDiasHosp: number;
        montoTotalMedicamento: number;
    }) {
        super({cedula, nombre, edadPaciente, diaEnEmergencia});
        this._cantidadDiasHosp = cantidadDiasHosp;
        this._montoTotalMedicamento = montoTotalMedicamento;
    }

    get cantidadDiasHosp(): number{
        return this._cantidadDiasHosp;
    } set cantidadDiasHosp(cantidadDiasHosp: number){
        this._cantidadDiasHosp = +cantidadDiasHosp;
    }

    get montoTotalMedicamento(): number{
        return this._montoTotalMedicamento;
    } set montoTotalMedicamento(montoTotalMedicamento: number){
        this._montoTotalMedicamento = +montoTotalMedicamento;
    }

    montoHospitalizacion(): number{
        return this._cantidadDiasHosp* 300;
    }
}