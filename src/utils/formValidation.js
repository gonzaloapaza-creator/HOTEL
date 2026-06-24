export const nameRegex = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[\s'-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;
export const documentRegex = /^[A-Za-z0-9-]{5,20}$/;
export const textRegex = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9\s.,;:¿?¡!()'"/-]*$/;

export const sanitizeLetters = (value) => value.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'-]/g, '').replace(/\s{2,}/g, ' ');
export const sanitizePhone = (value) => value.replace(/[^0-9+\s()-]/g, '').replace(/(?!^)\+/g, '').slice(0, 20);
export const sanitizeDocument = (value) => value.replace(/[^A-Za-z0-9-]/g, '').slice(0, 20);
export const sanitizeText = (value) => value.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9\s.,;:¿?¡!()'"/-]/g, '').replace(/\s{3,}/g, '  ');

export const validateRequired = (value) => String(value || '').trim().length > 0;
export const validateName = (value) => nameRegex.test(String(value || '').trim());
export const validateEmail = (value) => emailRegex.test(String(value || '').trim());
export const validatePhone = (value) => phoneRegex.test(String(value || '').trim());
export const validateDocument = (value) => documentRegex.test(String(value || '').trim());
export const validateText = (value) => textRegex.test(String(value || '').trim());
