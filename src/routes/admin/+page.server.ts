import type { PageServerLoad } from './$types';
import { getDashboardStats, getSalesChart, getStatusCounts } from '#lib/server/queries/admin.js';

export const load: PageServerLoad = async () => {
	const [stats, chart, statuses] = await Promise.all([
		getDashboardStats(),
		getSalesChart(14),
		getStatusCounts()
	]);
	return { stats, chart, statuses };
};