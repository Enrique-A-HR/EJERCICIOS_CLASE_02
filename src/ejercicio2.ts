import * as readline from 'readline';
class sistemaDeAutenticacion {
    private rl: readline.Interface;
    private usuarioIngresado: string = '';

    private usuarios = [
        { username: 'Admin', password: 'admin123', rol: 'Administrador' },
        { username: 'Cliente1', password: 'cliente123', rol: 'Cliente' },
        { username: 'Invitado', password: 'invitado123', rol: 'Invitado' }
    ];

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    iniciar(): void {
        this.pedirUsuario();
    }

    pedirUsuario(): void {
        this.rl.question('Ingrese su nombre de usuario:\n', (username: string) => {
            this.usuarioIngresado = username.trim();
            this.pedirContraseña();
        });
    }

    pedirContraseña(): void {
        this.rl.question('Ingrese su contraseña:\n', (password: string) => {
            this.validarCredenciales(this.usuarioIngresado, password.trim());
            this.rl.close();
        });
    }

    validarCredenciales(username: string, password: string): void {
        const usuario = this.usuarios.find(u => u.username === username);

        if (!usuario) {
            console.log('Usuario incorrecto');
            return;
        }

        if (usuario.password !== password) {
            console.log('Contraseña incorrecta');
            return;
        }

        console.log('Acceso concedido');
        console.log(`Rol: ${usuario.rol}`);
    }
}
const sistema = new sistemaDeAutenticacion();
sistema.iniciar();