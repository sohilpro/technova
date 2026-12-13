import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

function derive(password: string, salt: Buffer): Promise<Buffer> {
	return new Promise((resolve, reject) => {
		scrypt(password.normalize('NFKC'), salt, 64, (err, key) => (err ? reject(err) : resolve(key)));
	});
}

export async function hashPassword(password: string): Promise<string> {
	const salt = randomBytes(16);
	const key = await derive(password, salt);
	return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
	const [alg, saltHex, keyHex] = stored.split('$');
	if (alg !== 'scrypt' || !saltHex || !keyHex) return false;
	const key = await derive(password, Buffer.from(saltHex, 'hex'));
	const expected = Buffer.from(keyHex, 'hex');
	return key.length === expected.length && timingSafeEqual(key, expected);
}