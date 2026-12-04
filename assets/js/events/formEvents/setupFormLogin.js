import { validator } from '../../utils/validator.js';
import { showAlert } from '../../utils/showAlert.js';

export const setupFormLogin = () => {
    const form = document.querySelector('#formLogin')
    const { isEmail, isPassword } = validator ();

    if (form){
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.querySelector('#email').value;
            const password = document.querySelector('#password').value;

            if (!isEmail(email)){
                showAlert('Ooop, Esto no parece ser email', 'error')
                return;
            }

            if (!isPassword(password)){
                showAlert('La contraseña debe tener mínimo 8 caracteres, incluir al menos una letra mayúscula, una letra minúscula y uno de estos caracteres especiales: (! @ # $ % & *)', 'error');
                return;

            }

            //TODO: enviar todos los datos al servidor
        })
    }
}