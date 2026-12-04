import { validator } from '../../utils/validator.js';
import { showAlert } from '../../utils/showAlert.js';

export const setupFormRegister = () => {
    const form = document.querySelector('#formRegister');
    const { string, isEmail, isPassword, match } = validator();

    if (form) {

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.querySelector('#name').value;
            const email = document.querySelector('#email').value;
            const password = document.querySelector('#password').value;
            const repeat_Password = document.querySelector('#repeat_password').value;

            if (!string(name, 3, 50)) {
                showAlert('El nombre es obligatorio y debe tener entre 3 y 50 caracteres.', 'error');
                return;
            }

            if (!isEmail(email)) {
                showAlert('Oops! Esto no parece un correo electrónico.', 'error');
                return;
            }

            if (!isPassword(password)) {
                showAlert('La contraseña debe tener mínimo 8 caracteres, incluir al menos una letra mayúscula, una letra minúscula y uno de estos caracteres especiales: (! @ # $ % & *)', 'error');
                return;
            }

            if (!match(password, repeat_Password)) {
                showAlert('Las contraseñas no son iguales', 'error');
                return;
            }

            //TODO : enviar los datos al servidor

        })
    }

}