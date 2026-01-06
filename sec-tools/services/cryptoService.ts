import CryptoJS from 'crypto-js';
import { sm2, sm3, sm4 } from 'sm-crypto';

// --- Encoding ---

export const toBase64 = (str: string): string => {
  try {
    return btoa(unescape(encodeURIComponent(str))); // Handle UTF-8
  } catch (e) {
    return "Error: Invalid input for Base64 encoding";
  }
};

export const fromBase64 = (str: string): string => {
  try {
    return decodeURIComponent(escape(atob(str)));
  } catch (e) {
    return "Error: Invalid Base64 string";
  }
};

export const urlEncode = (str: string): string => encodeURIComponent(str);

export const urlDecode = (str: string, encoding: string = 'UTF-8'): string => {
  try {
    // If explicitly UTF-8, try native first for performance
    if (encoding === 'UTF-8') {
      try {
        return decodeURIComponent(str);
      } catch (e) {
         // If native fails, fall through to manual decoding
      }
    }

    // Manual percent-decoding to bytes for TextDecoder
    const bytes: number[] = [];
    for (let i = 0; i < str.length; i++) {
      if (str[i] === '%' && i + 2 < str.length) {
        const hex = str.substring(i + 1, i + 3);
        // Check if hex is valid
        if (/^[0-9a-fA-F]{2}$/.test(hex)) {
            bytes.push(parseInt(hex, 16));
            i += 2;
            continue;
        }
      }
      // If not encoded, push code unit (assuming single byte char for URL safe chars)
      const code = str.charCodeAt(i);
      bytes.push(code);
    }
    
    const decoder = new TextDecoder(encoding);
    return decoder.decode(new Uint8Array(bytes));
  } catch (e) {
    return "Error: Decoding failed for " + encoding;
  }
};

// --- JWT / Base64Url ---

export const base64UrlEncode = (str: string): string => {
  return toBase64(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export const base64UrlDecode = (str: string): string => {
  let m = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = m.length % 4;
  if (pad) {
    m += '='.repeat(4 - pad);
  }
  return fromBase64(m);
};

export const jwtSign = (headerStr: string, payloadStr: string, secret: string, algo: 'HS256' | 'none' = 'HS256'): string => {
    try {
        const headB64 = base64UrlEncode(headerStr);
        const bodyB64 = base64UrlEncode(payloadStr);
        const content = `${headB64}.${bodyB64}`;

        if (algo === 'none') {
            return `${content}.`;
        }

        const signature = CryptoJS.HmacSHA256(content, secret);
        const sigB64 = CryptoJS.enc.Base64.stringify(signature)
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        
        return `${content}.${sigB64}`;
    } catch (e) {
        return "Error signing JWT";
    }
}

// --- Hashing ---

export const generateHash = (str: string, type: 'MD5' | 'SHA1' | 'SHA256' | 'SHA512'): string => {
  switch (type) {
    case 'MD5': return CryptoJS.MD5(str).toString();
    case 'SHA1': return CryptoJS.SHA1(str).toString();
    case 'SHA256': return CryptoJS.SHA256(str).toString();
    case 'SHA512': return CryptoJS.SHA512(str).toString();
    default: return '';
  }
};

// --- AES ---

const getAesMode = (mode: string) => {
    switch (mode) {
        case 'ECB': return CryptoJS.mode.ECB;
        case 'CFB': return CryptoJS.mode.CFB;
        case 'OFB': return CryptoJS.mode.OFB;
        case 'CTR': return CryptoJS.mode.CTR;
        case 'CBC': default: return CryptoJS.mode.CBC;
    }
};

const getAesPadding = (padding: string) => {
    switch (padding) {
        case 'NoPadding': return CryptoJS.pad.NoPadding;
        case 'ZeroPadding': return CryptoJS.pad.ZeroPadding;
        case 'Iso10126': return CryptoJS.pad.Iso10126;
        case 'Iso97971': return CryptoJS.pad.Iso97971;
        case 'Pkcs7': default: return CryptoJS.pad.Pkcs7;
    }
};

export const aesEncrypt = (msg: string, secret: string, mode: string = 'CBC', padding: string = 'Pkcs7'): string => {
  if (!secret) return "Error: Key is required";
  try {
    return CryptoJS.AES.encrypt(msg, secret, {
        mode: getAesMode(mode),
        padding: getAesPadding(padding)
    }).toString();
  } catch (e) {
    return "Encryption Failed: " + (e as any).message;
  }
};

export const aesDecrypt = (cipher: string, secret: string, mode: string = 'CBC', padding: string = 'Pkcs7'): string => {
  if (!secret) return "Error: Key is required";
  try {
    const bytes = CryptoJS.AES.decrypt(cipher, secret, {
        mode: getAesMode(mode),
        padding: getAesPadding(padding)
    });
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    return originalText || "Error: Malformed ciphertext or wrong key/mode";
  } catch (e) {
    return "Decryption Failed: " + (e as any).message;
  }
};

// --- SM Series (ShangMi) ---

// SM3 Hash
export const sm3Hash = (msg: string): string => {
    try {
        return sm3(msg);
    } catch (e) {
        return "SM3 Error: " + (e as any).message;
    }
};

// SM4 Symmetric
export const sm4Encrypt = (msg: string, key: string, mode: 'cbc' | 'ecb' = 'cbc'): string => {
    try {
        // SM4 key must be 32 hex chars (16 bytes)
        // If user input is not hex, we need to handle it. For this tool, let's assume raw string implies we need to process or just warn.
        // But sm-crypto usually expects hex key. Let's try to convert utf8 key to hex if it's not.
        
        let validKey = key;
        if (validKey.length !== 32 || !/^[0-9a-fA-F]+$/.test(validKey)) {
             // Basic key derivation for UX: MD5 hash the passphrase to get 32 hex chars
             validKey = CryptoJS.MD5(key).toString();
        }

        return sm4.encrypt(msg, validKey, { mode });
    } catch (e) {
        return "SM4 Error: " + (e as any).message;
    }
};

export const sm4Decrypt = (cipher: string, key: string, mode: 'cbc' | 'ecb' = 'cbc'): string => {
    try {
        let validKey = key;
        if (validKey.length !== 32 || !/^[0-9a-fA-F]+$/.test(validKey)) {
             validKey = CryptoJS.MD5(key).toString();
        }
        return sm4.decrypt(cipher, validKey, { mode });
    } catch (e) {
        return "SM4 Error: " + (e as any).message;
    }
};

// SM2 Asymmetric
export const sm2GenerateKeyPair = (): { publicKey: string, privateKey: string } => {
    try {
        const keypair = sm2.generateKeyPairHex();
        return {
            publicKey: keypair.publicKey,
            privateKey: keypair.privateKey
        };
    } catch (e) {
        return { publicKey: "Error", privateKey: "Error" };
    }
};

export const sm2Encrypt = (msg: string, pubKey: string, cipherMode: 0 | 1 = 1): string => {
    try {
        // 0: C1C2C3, 1: C1C3C2 (default)
        return sm2.doEncrypt(msg, pubKey, cipherMode);
    } catch (e) {
        return "SM2 Error: " + (e as any).message;
    }
};

export const sm2Decrypt = (cipher: string, privKey: string, cipherMode: 0 | 1 = 1): string => {
    try {
        return sm2.doDecrypt(cipher, privKey, cipherMode);
    } catch (e) {
        return "SM2 Error: " + (e as any).message;
    }
};

// --- Generators ---

export const generatePassword = (length: number, useSpecial: boolean, useNumbers: boolean): string => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";
  const special = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
  
  let validChars = chars;
  if (useNumbers) validChars += nums;
  if (useSpecial) validChars += special;

  let pass = "";
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);

  for (let i = 0; i < length; i++) {
    pass += validChars[array[i] % validChars.length];
  }
  return pass;
};

export const generateUUID = (): string => {
  return crypto.randomUUID();
};

// --- RSA (Web Crypto API) ---

export const generateRSAKeyPair = async (): Promise<{ publicKey: string; privateKey: string }> => {
  const keyPair = await window.crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"]
  );

  const exportKey = async (key: CryptoKey, type: 'spki' | 'pkcs8') => {
    const exported = await window.crypto.subtle.exportKey(type, key);
    const exportedAsString = String.fromCharCode(...new Uint8Array(exported));
    const b64 = btoa(exportedAsString);
    const pem = `-----BEGIN ${type === 'spki' ? 'PUBLIC' : 'PRIVATE'} KEY-----\n${b64.match(/.{1,64}/g)?.join('\n')}\n-----END ${type === 'spki' ? 'PUBLIC' : 'PRIVATE'} KEY-----`;
    return pem;
  };

  return {
    publicKey: await exportKey(keyPair.publicKey, 'spki'),
    privateKey: await exportKey(keyPair.privateKey, 'pkcs8'),
  };
};

export const rsaEncrypt = async (message: string, pemPublicKey: string): Promise<string> => {
    try {
        // Simple PEM cleanup
        const pemHeader = "-----BEGIN PUBLIC KEY-----";
        const pemFooter = "-----END PUBLIC KEY-----";
        const pemContents = pemPublicKey.replace(pemHeader, "").replace(pemFooter, "").replace(/\s/g, "");
        const binaryDerString = atob(pemContents);
        const binaryDer = new Uint8Array(binaryDerString.length);
        for (let i = 0; i < binaryDerString.length; i++) {
            binaryDer[i] = binaryDerString.charCodeAt(i);
        }

        const key = await window.crypto.subtle.importKey(
            "spki",
            binaryDer.buffer,
            { name: "RSA-OAEP", hash: "SHA-256" },
            false,
            ["encrypt"]
        );

        const enc = new TextEncoder();
        const encoded = enc.encode(message);

        const ciphertext = await window.crypto.subtle.encrypt(
            { name: "RSA-OAEP" },
            key,
            encoded
        );

        const exportedAsString = String.fromCharCode(...new Uint8Array(ciphertext));
        return btoa(exportedAsString);
    } catch (e: any) {
        return "RSA Encryption Error: " + e.message;
    }
};

export const rsaDecrypt = async (ciphertextB64: string, pemPrivateKey: string): Promise<string> => {
    try {
        // Simple PEM cleanup
        const pemHeader = "-----BEGIN PRIVATE KEY-----";
        const pemFooter = "-----END PRIVATE KEY-----";
        const pemContents = pemPrivateKey.replace(pemHeader, "").replace(pemFooter, "").replace(/\s/g, "");
        const binaryDerString = atob(pemContents);
        const binaryDer = new Uint8Array(binaryDerString.length);
        for (let i = 0; i < binaryDerString.length; i++) {
            binaryDer[i] = binaryDerString.charCodeAt(i);
        }

        const key = await window.crypto.subtle.importKey(
            "pkcs8",
            binaryDer.buffer,
            { name: "RSA-OAEP", hash: "SHA-256" },
            false,
            ["decrypt"]
        );

        const binaryCipherString = atob(ciphertextB64);
        const binaryCipher = new Uint8Array(binaryCipherString.length);
        for (let i = 0; i < binaryCipherString.length; i++) {
            binaryCipher[i] = binaryCipherString.charCodeAt(i);
        }

        const decrypted = await window.crypto.subtle.decrypt(
            { name: "RSA-OAEP" },
            key,
            binaryCipher
        );

        const dec = new TextDecoder();
        return dec.decode(decrypted);
    } catch (e: any) {
        return "RSA Decryption Error: " + e.message;
    }
};

// --- Analyzer ---

export interface AnalysisResult {
    algo: string;
    probability: number;
    desc: string;
}

export const analyzeCrypto = (input: string): AnalysisResult[] => {
    const clean = input.trim();
    const len = clean.length;
    
    if (len === 0) return [];

    const isHex = /^[a-fA-F0-9]+$/.test(clean);
    const isBase64 = /^[a-zA-Z0-9+/=]+$/.test(clean);
    const results: AnalysisResult[] = [];

    // JWT
    if (clean.split('.').length === 3 && /^[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]*$/.test(clean)) {
        results.push({ algo: 'JWT', probability: 99, desc: 'JSON Web Token' });
    }

    // Hashes (Hex)
    if (isHex) {
        if (len === 32) {
             results.push({ algo: 'MD5', probability: 90, desc: '128-bit (Legacy)' });
             results.push({ algo: 'SM3', probability: 20, desc: 'If 256-bit (32 bytes = 64 hex)' }); // Wrong length for SM3, just filler
        }
        if (len === 64) {
            results.push({ algo: 'SHA-256', probability: 95, desc: '256-bit (Standard)' });
            results.push({ algo: 'SM3', probability: 80, desc: 'SM Standard Hash (256-bit)' });
            results.push({ algo: 'SM2 Public Key', probability: 40, desc: 'Compressed format usually' });
        }
        if (len === 128) results.push({ algo: 'SHA-512', probability: 95, desc: '512-bit' });
        if (len === 96) results.push({ algo: 'SM2 Encrypted', probability: 30, desc: 'C1C3C2 Format (Short)' });
    }

    // Crypt formats
    if (clean.startsWith('$2a$') || clean.startsWith('$2b$') || clean.startsWith('$2y$')) {
        results.push({ algo: 'BCrypt', probability: 100, desc: 'Blowfish-based Hash' });
    }
    
    // SM2 C1C3C2 often starts with 04 (uncompressed) + 64 bytes... 
    // SM4 usually hex or base64.

    // OpenSSL Encrypted
    if (clean.startsWith('U2FsdGVkX1')) { // "Salted__" in Base64
        results.push({ algo: 'OpenSSL Encrypted', probability: 95, desc: 'AES/DES/RC4 (Salted__)' });
    }

    return results.sort((a, b) => b.probability - a.probability);
};