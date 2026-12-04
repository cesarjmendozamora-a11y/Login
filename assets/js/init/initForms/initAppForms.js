import { setupFormLogin } from '../../events/formEvents/setupFormLogin.js';
import {setupFormRegister} from '../../events/formEvents/setupFormRegister.js';

export const initAppForms = () => {
    setupFormRegister();
    setupFormLogin();
}