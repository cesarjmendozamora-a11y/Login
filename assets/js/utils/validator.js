export const validator = () => {
    const string = (value, min = 1, max = Infinity) => {
        if (typeof value === 'string') {
            value = value.trim();
            const length = value.length;
            return length >= min && length <= max;
        }
        return false;
    }

    const isEmail = (value) => {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regexEmail.test(value);
    }

    const isPassword = (value) => {
        const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return regexPassword.test(value);
    }

    const match = (value1, value2) => {
        if (typeof value1 === 'string' && typeof value2 === 'string') {
            return value1.trim() === value2.trim();
        }
        return false;
    }

    return { 
        string,
        isEmail,
        isPassword,
        match
    }
    
}
