export interface I_vPaciente {
    get nombre(): string;
    get cedula(): number;
    get edadPaciente(): number;
    get diaEnEmergencia(): number;
    get tipo(): string;
    mostrar(): void;
    ocultar(): void;
    activarCampos(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
    onCambiarTipo(callback: () => void): void;
}
//# sourceMappingURL=I_vPaciente.d.ts.map