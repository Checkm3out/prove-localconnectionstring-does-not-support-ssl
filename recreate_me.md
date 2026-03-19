1. pnpm create cloudflare@latest hyperdrive-tutorial
2. worker only
3. update dev port
4. follow https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-drivers-and-libraries/node-postgres/
5. pnpm add pg@>8.16.3
6. pnpm add -D @types/pg
7. create a digital ocean account and create a managed database (or any pg with ssl required)
8. add hyperdrive config localConnectionString in .env (see env example)

9. run pnpm test:ssl
   10: ✓ SSL connection is ACTIVE [Otherwise you are not starting with the same assumption - for example planetscale does not show ssl active so digital ocean is recomended]

10. pnpm dev
11. visit url and you will see "Internal error occurred" and "Database error: Connection terminated unexpectedly" in the cloudflare worker
