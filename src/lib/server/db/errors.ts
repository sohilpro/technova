/** کد خطای PostgreSQL (مثلاً 23505 برای تکراری بودن مقدار unique) */
export function pgCode(e: unknown): string | undefined {
	const err = e as { code?: string; cause?: { code?: string } };
	return err?.code ?? err?.cause?.code;
}