/**
 * Standalone Node.js script to test PostgreSQL SSL connection
 * Run with: node test-ssl-node.js
 */

require('dotenv').config();
const { Client } = require('pg');

async function testSSLConnection() {
	// Replace with your actual connection string
	// You can also use process.env.DATABASE_URL if you set it as an environment variable
	const connectionString = process.env.CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE_SSL_DATABASE;

	const client = new Client({
		connectionString: connectionString,
		ssl: {
			rejectUnauthorized: false,
		},
	});

	console.log('Attempting to connect with SSL...');
	console.log('Connection string:', connectionString); // Hide password

	try {
		// Connect to the database
		await client.connect();
		console.log('✓ Connected successfully!\n');

		// Check SSL connection information
		const result = await client.query(`
			SELECT s.pid, s.ssl, s.version, s.cipher, s.client_dn
			FROM pg_stat_ssl s
			WHERE s.pid = pg_backend_pid()
		`);

		console.log('SSL Connection Information:');
		console.log('----------------------------');
		const sslInfo = result.rows[0];
		console.log('Process ID:', sslInfo.pid);
		console.log('SSL Enabled:', sslInfo.ssl);
		console.log('SSL Version:', sslInfo.version || 'N/A');
		console.log('Cipher:', sslInfo.cipher || 'N/A');
		console.log('Client DN:', sslInfo.client_dn || 'N/A');

		if (sslInfo.ssl) {
			console.log('\n✓ SSL connection is ACTIVE');
		} else {
			console.log('\n✗ SSL connection is NOT active');
		}

		// Close the connection
		await client.end();
		console.log('\nConnection closed.');
	} catch (error) {
		console.error('✗ Connection failed!');
		console.error('Error:', error.message);
		console.error('Full error:', error);
		process.exit(1);
	}
}

testSSLConnection();
