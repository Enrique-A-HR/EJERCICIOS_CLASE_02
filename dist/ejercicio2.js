import * as readline from 'readline';
class sistemaDeAutenticacion {
    rl;
    usuarioIngresado = '';
    usuarios = [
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
    iniciar() {
        this.pedirUsuario();
    }
    pedirUsuario() {
        this.rl.question('Ingrese su nombre de usuario:\n', (username) => {
            this.usuarioIngresado = username.trim();
            this.pedirContraseña();
        });
    }
    pedirContraseña() {
        this.rl.question('Ingrese su contraseña:\n', (password) => {
            this.validarCredenciales(this.usuarioIngresado, password.trim());
            this.rl.close();
        });
    }
    validarCredenciales(username, password) {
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
//# sourceMappingURL=ejercicio2.js.map