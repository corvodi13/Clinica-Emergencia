export default class Cl_mPaciente{
    protected _cedula: string = "";
    protected _nombre: string = "";
    protected _edadPaciente: number = 0;
    protected _diaEnEmergencia: number = 0;

    constructor({
        cedula,
        nombre,
        edadPaciente,
        diaEnEmergencia
    }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
    }){
        this._cedula = cedula;
        this._nombre = nombre;
        this._edadPaciente = edadPaciente;
        this._diaEnEmergencia = diaEnEmergencia;
    }

    get cedula(): string{
        return this._cedula;
    } set cedula(cedula: string){
        this._cedula = cedula;
    }

    get nombre(): string{
        return this._nombre;
    } set nombre(nombre: string){
        this._nombre = nombre;
    }

    get edadPaciente(): number{
        return this._edadPaciente;
    } set edadPaciente(edadPaciente: number){
        this._edadPaciente = +edadPaciente;
    }

    get diaEnEmergencia(): number{
        return this._diaEnEmergencia;
    } set diaEnEmergencia(diaEnEmergencia: number){
        this._diaEnEmergencia = +diaEnEmergencia;
    }

    medicoGuardia(): any{
        if(this._diaEnEmergencia === 6 || this._diaEnEmergencia === 7){
            return 180;
        } else 
            return 150;
        
    }

    
}