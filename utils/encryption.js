// lib/encryption.js
import CryptoJS from 'crypto-js';

const secretKey = process.env.NEXTAUTH_SECRET; // Make sure this is set in your environment

const encryptObject = (object) => {
    // const stringifiedObject = JSON.stringify(object);
    // return CryptoJS.AES.encrypt(stringifiedObject, secretKey).toString();
    const jsonString = JSON.stringify(object);
    return Buffer.from(jsonString).toString('base64');
};

export default encryptObject


