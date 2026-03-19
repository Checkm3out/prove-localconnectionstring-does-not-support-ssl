/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import { Client } from "pg";

export default {
	async fetch(request, env, ctx): Promise<Response> {
		// Create a new client instance for each request. Hyperdrive maintains the
		// underlying database connection pool, so creating a new client is fast.

		const connectionString = env.CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE_SSL_DATABASE;
		const client = new Client({
			// connectionString: env.HYPERDRIVE_SSL_DATABASE.connectionString,
			connectionString: connectionString,
			ssl: {
				rejectUnauthorized: false
			}
		});
		// console.log("used ", env.HYPERDRIVE_SSL_DATABASE.connectionString)
		console.log("used", connectionString)

		try {
			// Connect to the database
			await client.connect();

			// Check SSL connection information
			const result = await client.query(`
				SELECT s.pid, s.ssl, s.version, s.cipher, s.client_dn
				FROM pg_stat_ssl s
				WHERE s.pid = pg_backend_pid()
			`);

			return Response.json({
				success: true,
				sslInfo: result.rows[0],
				connectionString: connectionString,
			});
		} catch (error: any) {
			console.error("Database error:", error.message);

			return new Response("Internal error occurred", { status: 500 });
		}
	},
} satisfies ExportedHandler<Env>;
