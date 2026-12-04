import { validator } from "../../utils/validator.js";
import { showAlert } from "../../utils/showAlert.js";

export const setupFormForgot = () => {
    const form = document.querySelector('#formForgot');
    const { isEmail } = validator ();

    if (form) {
        form.addEventListener('submit', (e) =>{
            e.preventDefault();

            const email = document.querySelector('#email').value;
        
            if (!isEmail(email)) {
                showAlert ('Oops! Esto no parece ser un email.', 'error');
                return;
            }
        
        });
    }
}