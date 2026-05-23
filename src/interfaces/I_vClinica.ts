export interface I_vClinica {
    onNuevoPaciente(callback: () => void): void;

        reportar({
            cedula,
            montoTotalCancelar,
            medicoGuardia,
            porcentajePacientesCirugia,
    }: {
        cedula: string
        montoTotalCancelar: number
        medicoGuardia: number
        porcentajePacientesCirugia: number
    }): void;

    agregarPaciente({
        cedula,
        nombre,
        edadPaciente,
        diaEnEmergencia,
        tipo,
    }: {
        cedula: string;
        nombre: string;
        edadPaciente: number;
        diaEnEmergencia: number;
        tipo: string;
    }): void;
}