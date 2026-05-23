import Cl_mPaciente from "./Cl_mPaciente.js";
export default class Cl_mEmergencia extends Cl_mPaciente {
    private _honorarios;
    constructor({ cedula, nombre, edadPaciente, diaEnEmergencia, honorarios }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
        honorarios: boolean;
    });
    get honorarios(): boolean;
    set honorarios(honorarios: boolean);
    cobroHonorarios(): any;
}
//# sourceMappingURL=Cl_mEmergencia.d.ts.map