/*CLINICA EMERGENCIA

Una reconocida clínica de la ciudad, requiere de un sistema computarizado que le permita
llevar el control de los pacientes que asisten al área de emergencia. Se sabe, que en el
área de emergencia se atienden a dos tipos de pacientes:
    Pacientes que ingresan para realizar historia de admisión por cirugía ya programada.
    Pacientes que ingresan por alguna emergencia de salud.
Independientemente del tipo de paciente, la clínica registra la cédula, nombre, 
edad del paciente y día en el que estuvo en la emergencia (1. lunes, 2. martes, … 6. sábado, 7.domingo)
Por supuesto, es importante saber cuál es el tipo de paciente (1. Cirugía o 2. Emergencia de salud).
Después de haber conversado con los directivos de la clínica, se obtuvo la siguiente información:
    Para ambos tipos de pacientes (cirugía o emergencia de salud), el monto por el servicio del médico
de guardia es de $150, sin embargo, para los días sábado y domingo dicho monto se incrementa en un 20%. 
    Cuando un paciente ingresa por emergencia de salud, el médico de guardia lo examina y si es necesario
solicita la evaluación de un especialista, lo cual genera unos honorarios. Por supuesto, 
si el paciente no requiere de un médico especialista, los honorarios referentes al mismo son 
de cero dólares. Este dato debe ser registrado.
    En lo que respecta a los pacientes que ingresan por cirugía, estos deben entregar el presupuesto 
aprobado por la clínica y de allí se toman los siguientes datos: cantidad de días de hospitalización,
monto dólares totales del equipo médico al cargo de la cirugía y monto de los dólares totales de los 
medicamentos requeridos. La clínica establece, que por cada día de hospitalización el paciente debe 
cancelar $300, correspondientes a gastos de servicio de habitación, enfermería, dieta y entre otros.
El objetivo final es que el sistema indique por cada paciente: la cédula y el monto total que debe
cancelar.
Además, la clínica necesita conocer el monto total cobrado por los servicios del médico de 
guardia entre todos los pacientes atendidos y el porcentaje de pacientes que ingresan por cirugía.

*/

import Cl_mClinica from "../models/Cl_mClinica.js";
import type { I_vClinica } from "../interfaces/I_vClinica.js";
import Cl_cPaciente from "./Cl_cPaciente.js";
import Cl_mCirugia from "../models/Cl_mCirugia.js";
import Cl_mEmergencia from "../models/Cl_mEmergencia.js";

export default class Cl_cClinica {
    private mClinica: Cl_mClinica = new Cl_mClinica();
    private vClinica: I_vClinica;
    private cPaciente: Cl_cPaciente;
    

    constructor(vistaClinica: I_vClinica, controlador: Cl_cPaciente, vistaPaciente: Cl_mPaciente) {
        this.vClinica = vistaClinica;
        this.cPaciente = controladorPaciente;
        this.vClinica.onNuevoPaciente(() => this.procesar1Paciente());
    }
    
    private procesar1Paciente(): void {
        this.cPaciente.solicitarPaciente((paciente) => {
            if (paciente !== null) {
                this.mClinica.procesarPaciente(paciente);

        let tipo = "";
        let detalle = "";
        
        if (paciente instanceof Cl_mEmergencia) {
            tipo = "Emergencia";
            detalle = `${paciente.honorarios} honorarios`;
        } else if (paciente instanceof Cl_mCirugia) {
            tipo = "Clinica";
            detalle = `${paciente.cantidadDiasHosp} cantidadDiasHosp` + `${paciente.montoTotalMedicamento} montoTotalMedicamento`;

        }
        
        this.vClinica.agregarPaciente({
            nombre: paciente.nombre,
            cedula: paciente.cedula,
            edadPaciente: paciente.edadPaciente,
            diaEnEmergencia: paciente.diaEnEmergencia,
            tipo,
        });
        
        this.vClinica.reportar({
            cedula: this.cPaciente.cedula,
            montoTotalCancelar: this.mClinica.montoTotalCancelar(),
            medicoGuardia: this.mClinica.montoMedicoGuardia(),
            porcentajePacientesCirugia: this.mClinica.porcentajePacientesCirugia(),
        });
        }
    });
    }
}



