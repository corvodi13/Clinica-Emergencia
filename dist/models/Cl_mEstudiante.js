export default class Cl_mEstudiante {
    _nombre;
    _acumuladoNotas;
    _cantidadMaterias;
    constructor(nombre, acumuladoNotas, cantidadMaterias) {
        this._nombre = nombre;
        this._acumuladoNotas = acumuladoNotas;
        this._cantidadMaterias = cantidadMaterias;
    }
    get nombre() {
        return this._nombre;
    }
    get acumuladoNotas() {
        return this._acumuladoNotas;
    }
    get cantidadMaterias() {
        return this._cantidadMaterias;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    set acumuladoNotas(acumuladoNotas) {
        this._acumuladoNotas = +acumuladoNotas;
    }
    set cantidadMaterias(cantidadMaterias) {
        this._cantidadMaterias = +cantidadMaterias;
    }
}
//# sourceMappingURL=Cl_mEstudiante.js.map