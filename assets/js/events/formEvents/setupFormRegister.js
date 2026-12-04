import { validator } from '../../utils/validator.js';

export const setupFormRegister = () => {
    const form = document.querySelector('#formRegister');
    const { string, isEmail, isPassword, match } = validator();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.querySelector('#name').value;
        const email = document.querySelector('#email').value;
        const password = document.querySelector('#password').value;
        const repeat_Password = document.querySelector('#repeat_password').value;

        if (!string(name, 3, 50)) {
            console.log('El nombre es obligatorio y debe tener entre 3 y 50 caracteres');
            return;
        }

        if (!isEmail(email)) {
            console.log('Oops! Esto no parece un correo electrónico.');
            return;
        }

        if (!isPassword(password)) {
            console.log('La contraseña debe tener mínimo 8 caracteres, incluir al menos una letra mayúscula, una letra minúscula y uno de estos caracteres especiales: (! @ $ & *)');
            return;
        }

        if (!match(password, repeat_Password)) {
            console.log('Las contraseñas no son iguales');
            return;
        }

        console.log('passed....');

        
    

    })
}