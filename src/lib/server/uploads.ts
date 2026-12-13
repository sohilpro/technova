import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import path from 'node:path';

export const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR ?? 'uploads');
export const FILE_RE = /^[a-f0-9]{32}\.(jpg|png|webp)$/;
const MAX_SIZE = 3 * 1024 * 1024;

export class UploadError extends Error {}

function sniff(b: Buffer): 'jpg' | 'png' | 'webp' | null {
	if (b.length > 12 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
	if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
	if (b.length > 12 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
	return null;
}

export async function deleteImage(url: string) {
	const name = url.replace('/uploads/', '');
	if (!FILE_RE.test(name)) return;
	await unlink(path.join(UPLOAD_DIR, name)).catch(() => {});
}

/** ذخیره‌ی چند تصویر؛ اگر یکی خطا داد، بقیه هم پاک می‌شوند */
export async function saveImages(files: File[]): Promise<string[]> {
	const saved: string[] = [];
	try {
		await mkdir(UPLOAD_DIR, { recursive: true });
		for (const file of files) {
			if (file.size > MAX_SIZE) throw new UploadError('حجم هر تصویر حداکثر ۳ مگابایت است');
			const buf = Buffer.from(await file.arrayBuffer());
			const ext = sniff(buf);
			if (!ext) throw new UploadError('فقط تصاویر JPG، PNG و WebP مجاز است');
			const name = `${randomBytes(16).toString('hex')}.${ext}`;
			await writeFile(path.join(UPLOAD_DIR, name), buf);
			saved.push(`/uploads/${name}`);
		}
		return saved;
	} catch (e) {
		await Promise.all(saved.map(deleteImage));
		throw e;
	}
}