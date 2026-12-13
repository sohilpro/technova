const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 10 * 60 * 1000;

export function isLimited(key: string): boolean {
	const entry = attempts.get(key);
	if (!entry) return false;
	if (entry.resetAt < Date.now()) {
		attempts.delete(key);
		return false;
	}
	return entry.count >= MAX_ATTEMPTS;
}

export function registerFailure(key: string) {
	const entry = attempts.get(key);
	if (!entry || entry.resetAt < Date.now()) {
		attempts.set(key, { count: 1, resetAt: Date.now() + WINDOW_MS });
	} else {
		entry.count++;
	}
}

export function resetFailures(key: string) {
	attempts.delete(key);
}