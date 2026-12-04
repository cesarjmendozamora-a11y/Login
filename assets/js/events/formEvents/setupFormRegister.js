
export const setupFormRegister = () => {

    const form = document.querySelector('#formRegister');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.querySelector('#name').value;
        const email = document.querySelector('#email').value;
        const password = document.querySelector('#password').value;
        const repeat_Password = document.querySelector('#repeat_password').value;

        if (name === '') {
            console.log('El nombre es obligatorio');
            return;
        }

        if (email === '') {
            console.log('El email es obligatorio');
            return;
        }

        if (password === '') {
            console.log('La password es obligatoria');
            return;
        }

        if (password !== repeat_Password) {
            console.log('Las contraseñas no son iguales');
            return;
        }

        console.log('passed....');

        
    

    })
}