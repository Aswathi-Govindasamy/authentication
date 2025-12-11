export const validateRegister = ({ username, email, password }) => {
if (!username || !email || !password) return "username, email and password are required.";
if (typeof password !== 'string' || password.length < 6) return "password must be at least 6 characters.";
const re = /\S+@\S+\.\S+/;
if (!re.test(email)) return "invalid email format.";
return null;
};


export const validateLogin = ({ email, password }) => {
if (!email || !password) return "email and password are required.";
return null;
};