import { validator } from '../../utils/validator.js';
import { showAlert } from '../../utils/showAlert.js';

export const setupFormReset = () => {
    const form = document.querySelector('#formReset');
    const { isPassword, match} = validator();

    if (form) {
        form.addEventListener('submit', (e) =>{
            e.preventDefault();

            const password = document.querySelector('#password').value;
            const repeat_password = document.querySelector('#repeat_password').value;

            if (!isPassword(password)) {
                showAlert('La contraseña debe tener mínimo 8 caracteres, incluir al menos una letra mayúscula, una letra minúscula y uno de estos caracteres especiales: (! @ # $ % & *)', 'error');
                return;
            }

            if (!match(password, repeat_password)) {
                showAlert('Las contraseñas no son iguales.', 'error');
                return;
            }

            // TODO: enviar los datos al backend.

        })
    }

}