import { JSHash, CONSTANTS } from 'react-native-hash';

export const criptografar = async (texto) => {
  return await JSHash(texto, CONSTANTS.HashAlgorithms.sha256);
};