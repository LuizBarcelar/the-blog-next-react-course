import { hashPassword } from '../lib/login/password-hashing.js';

(async () => {
  const minhaSenha = '123456789'; // NÃO ESQUECER DE APAGAR SUA SENHA DAQUIS
  const hashDaSuaSenhaEmBase64 = await hashPassword(minhaSenha);

  console.log({ hashDaSuaSenhaEmBase64 });
})();

