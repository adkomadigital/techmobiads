This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

To test on a mobile device, open the Network URL shown by `next dev`. Add that URL's hostname or IP to `allowedDevOrigins` in `next.config.ts`, then restart the dev server.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The site uses the system Arial font stack to avoid loading unused web fonts.

## Production server (EC2)

Install PM2 once, then install dependencies, build the production app, and start it with PM2:

```bash
sudo npm install --global pm2
npm ci
npm run build
pm2 start ecosystem.config.cjs
pm2 startup
# Run the command printed by `pm2 startup`, then save the process list:
pm2 save
```

The PM2 config runs the `npm start` script on port `3300`. Check the process with `pm2 status` and view logs with `pm2 logs techmobiads`. `npm run dev` remains on port `3000` for local development. For EC2, proxy traffic from Nginx or an Application Load Balancer to port `3300`; if exposing the app directly, allow inbound TCP `3300` in the instance security group and restrict the source where possible.

### Automatic deployment

The GitHub Actions workflow runs lint and TypeScript checks on pushes to `main`, then builds and restarts the app on EC2. Add these repository Actions secrets:

- `EC2_HOST`: the instance's public DNS name or IP
- `EC2_SSH_PRIVATE_KEY`: the private key for the `ubuntu` account
- `EC2_KNOWN_HOSTS`: the verified SSH host-key line for that same host

The EC2 checkout must be on `main` and able to pull `origin` (configure a read-only GitHub deploy key on EC2 if the repository is private). The workflow expects the checkout at `/home/ubuntu/projects/techmobiads`; update `.github/workflows/deploy.yml` if your path or SSH user differs. Keep the server's ignored `.env.local` in place; the workflow does not transfer secrets.

The EC2 security group must allow SSH from the GitHub Actions runner for deployments to connect. Do not expose SSH to `0.0.0.0/0`; use a restricted runner/network or a self-hosted runner/AWS Systems Manager if you cannot safely allow the hosted runner.

## Admin authentication

Set `JWT_SECRET` and `ADMIN_REGISTRATION_KEY` in `.env.local` before using admin authentication. Both values must be at least 32 bytes; keep them private and restart the dev server after changing them. The registration key is required to prevent untrusted users from creating admin accounts.

Create an admin using Postman:

- Method: `POST`
- URL: `http://localhost:3000/api/auth/register`
- Header: `Content-Type: application/json`
- Header: `x-admin-registration-key: <your ADMIN_REGISTRATION_KEY>`
- JSON body:

```json
{
  "name": "Site Admin",
  "email": "admin@example.com",
  "password": "your-admin-password"
}
```

Successful registration returns `201 Created`. Invalid input returns `400`, an incorrect registration key returns `403`, an unset/invalid registration-key configuration returns `503`, a duplicate email returns `409`, and database errors return `500`.

Sign in at `http://localhost:3000/login`. A successful login returns `200 OK`, sets a one-hour, HttpOnly JWT cookie, and redirects to `/admin/dashboard`; invalid credentials return `401`. All `/admin` routes require a valid admin JWT. The JWT secret must be configured for login to succeed.

The admin settings page has tabs for site/contact details, social links, search metadata, trusted head/body HTML snippets, and SMTP. Changes autosave to the database; the public contact page, navigation/footer links, site metadata, custom snippets, and contact email delivery use the saved values. SMTP passwords are encrypted at rest using a key derived from `JWT_SECRET`, are never returned to the browser, and are preserved when the password field is left blank. Keep `JWT_SECRET` stable or previously saved SMTP passwords cannot be decrypted.

Custom HTML and JavaScript snippets are inserted on public pages at the selected head/body placement. Raw JavaScript is wrapped automatically; full HTML snippets can include their own `<script>` tags. Only add code from a trusted source, and update the privacy/cookie disclosures and any required consent handling before enabling analytics or tracking.

## Database connectivity check

Open `http://localhost:3000/api/test-db` to test MySQL authentication without creating a database or tables. It returns `200` on success or `503` on failure; the detailed error is logged in the terminal running Next.js.

On the first application database request, Sequelize creates any missing model tables. The configured database user must have permission to create tables during initial setup.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
