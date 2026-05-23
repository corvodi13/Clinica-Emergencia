export interface I_vPaciente {
    get nombre(): string;
    get cedula(): string;
    get edadPaciente(): number;
    get diaEnEmergencia(): number;
    get tipo(): string;
    get honorarios(): number;
    get cantidadDiasHosp(): number;
    get montoTotalMedicamento(): number;

    mostrar(): void;
    ocultar(): void;
    activarCampos(): void;

    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
    onCambiarTipo(callback: () => void): void;
}