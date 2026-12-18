import * as Crypto from 'expo-crypto';
import { pbkdf2Async } from '@noble/hashes/pbkdf2';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, hexToBytes } from '@noble/hashes/utils';
export async function passwordVerifier(password: string, salt: string) {
    // Local-only academic prototype: salted PBKDF2, never a plaintext password.
    return bytesToHex(await pbkdf2Async(sha256, password, hexToBytes(salt), { c: 600000, dkLen: 32, asyncTick: 8 }));
}
export async function makeCredentials(password: string) {
    const salt = bytesToHex(await Crypto.getRandomBytesAsync(16));
    return { salt, verifier: await passwordVerifier(password, salt) };
}
export function sameVerifier(a: string, b: string) {
    if (a.length !== b.length)
        return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++)
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
}
