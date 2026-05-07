<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageServerData } from './$types';

	let { data, form } = $props() as { data: PageServerData; form: ActionData | null };
</script>

<div class="page">
	<header class="header">
		<div class="title">
			<h1>Watchlist</h1>
			<p class="subtitle">Add movies you want to watch.</p>
		</div>

		<div class="user">
			<div class="userText">
				<div class="userName">{data.user.name}</div>
				<div class="userEmail">{data.user.email}</div>
			</div>
			<form method="post" action="?/signOut" use:enhance>
				<button class="secondary" type="submit">Sign out</button>
			</form>
		</div>
	</header>

	<main class="main">
		<section class="card">
			<h2>Add a movie</h2>
			<form method="post" action="?/add" use:enhance class="addForm">
				<label class="field">
					<span class="label">Title</span>
					<input name="title" autocomplete="off" placeholder="e.g. Arrival" />
				</label>
				<button type="submit">Add</button>
			</form>
			{#if form?.message}
				<p class="error">{form.message}</p>
			{/if}
		</section>

		<section class="card">
			<h2>Your list</h2>
			{#if data.items.length === 0}
				<p class="muted">Nothing yet. Add your first movie above.</p>
			{:else}
				<ul class="list">
					{#each data.items as item (item.id)}
						<li class="listItem">{item.title}</li>
					{/each}
				</ul>
			{/if}
		</section>
	</main>
</div>

<style>
	.page {
		max-width: 880px;
		margin: 0 auto;
		padding: 32px 20px 64px;
		font-family:
			system-ui,
			-apple-system,
			Segoe UI,
			Roboto,
			Helvetica,
			Arial,
			sans-serif;
		color: #0f172a;
	}

	.header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 24px;
	}

	h1 {
		font-size: 28px;
		margin: 0;
		letter-spacing: -0.02em;
	}

	h2 {
		font-size: 16px;
		margin: 0 0 12px;
	}

	.subtitle {
		margin: 6px 0 0;
		color: #475569;
	}

	.user {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.userText {
		text-align: right;
		line-height: 1.2;
	}

	.userName {
		font-weight: 600;
	}

	.userEmail {
		color: #64748b;
		font-size: 13px;
	}

	.main {
		display: grid;
		grid-template-columns: 1fr;
		gap: 16px;
	}

	@media (min-width: 720px) {
		.main {
			grid-template-columns: 1fr 1fr;
			align-items: start;
		}
	}

	.card {
		border: 1px solid #e2e8f0;
		border-radius: 14px;
		padding: 16px;
		background: #ffffff;
		box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
	}

	.addForm {
		display: flex;
		gap: 10px;
		align-items: flex-end;
	}

	.field {
		display: grid;
		gap: 6px;
		flex: 1;
	}

	.label {
		font-size: 13px;
		color: #475569;
	}

	input {
		border: 1px solid #cbd5e1;
		border-radius: 10px;
		padding: 10px 12px;
		font-size: 14px;
		outline: none;
	}

	input:focus {
		border-color: #6366f1;
		box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
	}

	button {
		border: 1px solid #4f46e5;
		background: #4f46e5;
		color: #fff;
		border-radius: 10px;
		padding: 10px 12px;
		font-weight: 600;
		cursor: pointer;
	}

	button.secondary {
		border-color: #cbd5e1;
		background: #ffffff;
		color: #0f172a;
	}

	button.secondary:hover {
		background: #f8fafc;
	}

	.list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 8px;
	}

	.listItem {
		padding: 10px 12px;
		border: 1px solid #e2e8f0;
		border-radius: 12px;
		background: #f8fafc;
	}

	.muted {
		color: #64748b;
		margin: 0;
	}

	.error {
		margin: 10px 0 0;
		color: #b91c1c;
	}
</style>
