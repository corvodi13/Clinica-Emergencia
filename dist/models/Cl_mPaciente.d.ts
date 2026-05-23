export default class Cl_mPaciente {
    protected _cedula: string;
    protected _nombre: string;
    protected _edadPaciente: number;
    protected _diaEnEmergencia: number;
    constructor({ cedula, nombre, edadPaciente, diaEnEmergencia }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
    });
    get cedula(): string;
    set cedula(cedula: string);
    get nombre(): string;
    set nombre(nombre: string);
    get edadPaciente(): number;
    set edadPaciente(edadPaciente: number);
    get diaEnEmergencia(): number;
    set diaEnEmergencia(diaEnEmergencia: number);
    medicoGuardia(): any;
}
//# sourceMappingURL=Cl_mPaciente.d.ts.map