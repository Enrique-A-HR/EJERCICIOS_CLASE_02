import * as readline from 'readline';
class NotaEstudiante {
    rl;
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }
    iniciar() {
        this.pedirNota();
    }
    pedirNota() {
        this.rl.question('Ingrese la nota del estudiante:\n', (input) => {
            const nota = parseFloat(input);
            console.log(`Nota ingresada: [ ${input.trim()} ]`);
            this.evaluarNota(nota);
            this.rl.close();
        });
    }
    evaluarNota(nota) {
        if (nota >= 0 && nota <= 10) {
            if (nota >= 9) {
                console.log('Excelente');
            }
            else if (nota >= 7.0 && nota <= 8.9) {
                console.log('Bueno');
            }
            else if (nota >= 6.0 && nota <= 6.9) { // incluye 6.0
                console.log('Regular');
            }
            else if (nota < 6.0) {
                console.log('Reprobado');
            }
        }
        else {
            console.log('Nota inválida. Por favor, ingrese una nota entre 0 y 10.');
        }
    }
}
const notaEstudiante = new NotaEstudiante();
notaEstudiante.iniciar();
//# sourceMappingURL=ejercicio1.js.map