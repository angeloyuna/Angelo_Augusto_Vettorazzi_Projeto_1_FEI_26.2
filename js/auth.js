async function criarHashSalt(senha) {

  const salt = crypto.getRandomValues(new Uint8Array(16));

  const encoder = new TextEncoder();
  const bytesSenha = encoder.encode(senha);

  const combinarSaltBytesSenha = new Uint8Array(salt.length + bytesSenha.length);
  combinarSaltBytesSenha.set(salt);
  combinarSaltBytesSenha.set(bytesSenha, salt.length);

  const hashBuffer = await crypto.subtle.digest('SHA-256', combinarSaltBytesSenha);

  const bufferToHex = (buffer) =>
    Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');

  return {
    salt: bufferToHex(salt),
    hash: bufferToHex(hashBuffer),
  };
}

async function verificarHashSenha(password, saltGuardado, hexGuardado) {

  const salt = new Uint8Array(saltGuardado.match(/.{1,2}/g).map((byte) => parseInt(byte, 16)));

  const encoder = new TextEncoder();
  const bytesSenha = encoder.encode(password);

  const combinarSaltBytesSenha = new Uint8Array(salt.length + bytesSenha.length);
  combinarSaltBytesSenha.set(salt);
  combinarSaltBytesSenha.set(bytesSenha, salt.length);

  const hashBuffer = await crypto.subtle.digest('SHA-256', combinarSaltBytesSenha);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return hashHex === hexGuardado;
}

export async function obterHashSaltSenha(senha) {
    const { salt, hash } = await criarHashSalt(senha);
    return {
        salt: salt,
        hash: hash,
    };
}

export function verificarValidadeSenhaComHash(senha, salt, hash) {
    return verificarHashSenha(senha, salt, hash);
}