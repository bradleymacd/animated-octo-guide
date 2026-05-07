import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { watchlistItem } from '$lib/server/db/schema';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, '/demo/better-auth/login');
	}

	const items = await db
		.select({
			id: watchlistItem.id,
			title: watchlistItem.title,
			createdAt: watchlistItem.createdAt
		})
		.from(watchlistItem)
		.where(eq(watchlistItem.userId, event.locals.user.id))
		.orderBy(desc(watchlistItem.createdAt), desc(watchlistItem.id));

	return { user: event.locals.user, items };
};

export const actions: Actions = {
	add: async (event) => {
		if (!event.locals.user) {
			return redirect(302, '/demo/better-auth/login');
		}

		const formData = await event.request.formData();
		const title = formData.get('title')?.toString().trim() ?? '';

		if (!title) {
			return fail(400, { message: 'Please enter a title.' });
		}

		await db.insert(watchlistItem).values({
			userId: event.locals.user.id,
			title
		});

		return { ok: true as const };
	},

	signOut: async (event) => {
		await auth.api.signOut({
			headers: event.request.headers
		});
		return redirect(302, '/demo/better-auth/login');
	}
};
