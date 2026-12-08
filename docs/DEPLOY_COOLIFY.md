# Deploying VivaWorkbench on a Contabo server with Coolify

VivaWorkbench runs as two containers on its own server:

| App | Address | Built from | Port |
|---|---|---|---|
| Web app | `https://vivaworkbench.com` (and `www.`) | `tivorah/vivaworkbench-web`, `Dockerfile` | 80 |
| API | `https://api.vivaworkbench.com` | `tivorah/vivaworkbench-api`, `Dockerfile` | 4000 |

The database stays on Aiven, so the server holds no participant data at rest. Both Dockerfiles have been test-built,
and the API container was run against a clean database: it applied all migrations, started, and passed its health check.

---

## 1. Order the server on Contabo

1. Contabo › **Cloud VPS**. Choose a plan with **at least 4 vCPU and 8 GB RAM** (builds briefly need about 2 GB).
2. **Region: Australia (Sydney).** Participant data is sensitive, so keep the server in Australia.
3. **Image: Ubuntu 24.04**, plain, without any app or panel.
4. Add your **SSH public key**, and note the server's IP address once it's ready.

## 2. Add it to your existing Coolify

You don't need a second Coolify. In the Coolify you already use:

1. **Keys & Tokens › Private Keys:** make sure the key matching step 1.4 is there.
2. **Servers › + Add:** enter the IP, user `root`, port `22`, and that key. Then **Validate Server & Install Docker**.
3. On the new server, allow only SSH and web traffic:
   ```
   ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp && ufw --force enable
   ```
4. Turn on automatic security updates: `apt install -y unattended-upgrades`.

## 3. Point the domain at the server

At your domain registrar, add these DNS records, all pointing at the new server's IP:

| Type | Name | Value |
|---|---|---|
| A | `@` (vivaworkbench.com) | server IP |
| A | `www` | server IP |
| A | `api` | server IP |

Coolify fetches the HTTPS certificates once the records resolve.

## 4. Let the server reach the database

In the **Aiven console** for the VivaWorkbench database:

1. **Allowed IP addresses:** add the new server's IP.
2. **Overview › CA certificate:** download it. You'll paste it into `DATABASE_CA_CERT` below.
3. Copy the **Service URI** and change the end to `?sslmode=verify-full`.
4. Check the service runs in an **Australian region**.

## 5. Push the code

Coolify builds from the standalone repos `tivorah/vivaworkbench-api` and `tivorah/vivaworkbench-web`, not from
`vivaworkbench`. Work happens in `vivaworkbench`, so before each deploy:

1. Merge the change into `vivaworkbench` `main`.
2. Re-sync the app repos: copy `vivaworkbench-api` and `vivaworkbench-web` (tracked files only, never the local
   secrets in `vivaworkbench-api`) into their repos and push to `main`. Each repo keeps its own lockfile, Dockerfile and CI.
3. Wait for the app repo's CI to pass. With Auto Deploy on (section 7), the push to its `main` redeploys it.

## 6. Create the project in Coolify

**Projects › + Add › "VivaWorkbench"**, environment **production**. Then add two resources, both from the
GitHub repository and both on the **new server**.

### 6a. The API (add this first)

If `vivaworkbench-api` or `vivaworkbench-web` isn't in the repository list, give Coolify's GitHub app access to them first
(GitHub › Settings › Applications › the Coolify app › Configure › Repository access).

**+ New › Public/Private Repository** (GitHub app) › `vivaworkbench-api` › branch `main`, then:

- **Build pack:** Dockerfile
- **Base directory:** `/`
- **Dockerfile location:** `/Dockerfile`
- **Ports exposes:** `4000`
- **Domains:** `https://api.vivaworkbench.com`
- **Health check:** on, path `/health`, port `4000`

**Environment variables.** Mark the secrets as secret and none of them as build variables:

```
PORT=4000
HOST=0.0.0.0
WEB_ORIGINS=https://vivaworkbench.com,https://www.vivaworkbench.com
WEB_APP_URL=https://vivaworkbench.com
BETTER_AUTH_URL=https://api.vivaworkbench.com
PUBLIC_API_URL=https://api.vivaworkbench.com
AUTH_COOKIE_SECURE=true
TRUST_PROXY=true
TRUST_PROXY_CIDRS=10.0.0.0/8,172.16.0.0/12,192.168.0.0/16
WORKSPACE_TIME_ZONE=Australia/Sydney
BOTS_SCHEDULER=on
SEED_DEMO_DATA=false

DATABASE_URL=postgres://USER:PASSWORD@HOST:PORT/DBNAME?sslmode=verify-full
DATABASE_CA_CERT=-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----
AUTH_SECRET=            # openssl rand -base64 48   (new value, never reuse the local one)
INTEGRATION_ENCRYPTION_KEY=   # openssl rand -base64 32   (keep it safe: losing it disconnects every integration)
```

Paste the CA certificate on one line, with each line break written as `\n`.

Then copy over the services you use from your local `vivaworkbench-api/.env`, with the addresses switched to the API's domain:

```
ANTHROPIC_API_KEY=...
RESEND_API_KEY=...
EMAIL_FROM=VivaWorkbench <notifications@vivaworkbench.com>
XERO_CLIENT_ID=...   XERO_CLIENT_SECRET=...   XERO_REDIRECT_URI=https://api.vivaworkbench.com/v1/integrations/xero/callback
GOOGLE_MAIL_REDIRECT_URI=https://api.vivaworkbench.com/v1/mail/google/callback
MICROSOFT_MAIL_REDIRECT_URI=https://api.vivaworkbench.com/v1/mail/microsoft/callback
ZOHO_MAIL_REDIRECT_URI=https://api.vivaworkbench.com/v1/mail/zoho/callback
```

Database migrations run each time the API starts. Set `RUN_MIGRATIONS=false` to skip them.

**Deploy**, then open `https://api.vivaworkbench.com/health`. It should show `{"status":"ok",...}`.

### 6b. The web app

**+ New › Public/Private Repository** › `vivaworkbench-web` › branch `main`, then:

- **Build pack:** Dockerfile
- **Base directory:** `/`
- **Dockerfile location:** `/Dockerfile`
- **Ports exposes:** `80`
- **Domains:** `https://vivaworkbench.com,https://www.vivaworkbench.com`

**Environment variables.** Tick **"Build Variable"** on both, because they are baked into the page when it's built:

```
VITE_API_URL=https://api.vivaworkbench.com
VITE_DATA_MODE=api
```

**Deploy**, then open `https://vivaworkbench.com`. You should see the home page, and **Sign in** should show the sign-in screen.

### 6c. Optional: Redis cache

**+ New › Database › Redis** on the same server. Copy its **internal** URL into the API as `REDIS_URL`, then
redeploy the API. The app works without it; it only speeds up busy lists.

## 7. After the first deploy

- **Create your account** at `https://vivaworkbench.com/#/auth?mode=register`.
- **Update the redirect addresses** in each connected service's developer console (Xero, Google Cloud, Microsoft
  Entra, Zoho, Meta, Stripe webhooks) to the `https://api.vivaworkbench.com/...` addresses above.
- **Automatic deploys:** in each resource, turn on **Auto Deploy**, so a push to `main` redeploys it.
- **Backups:** Aiven backs up the database. The server holds no data, so a Contabo snapshot after setup is enough.
- **Check the connections** from the API container's terminal in Coolify: `node dist/check-connections.js`.
  It confirms each service accepts its key and prints no secrets.

## If something goes wrong

| Symptom | Likely cause |
|---|---|
| API log: `Remote DATABASE_URL requires an Aiven CA certificate` | `DATABASE_CA_CERT` is missing or not on one line with `\n` |
| API log: `TRUST_PROXY_CIDRS is required` | `TRUST_PROXY=true` without `TRUST_PROXY_CIDRS` |
| API can't reach the database (timeout) | Server IP not in Aiven's allowed IP addresses |
| Sign-in works but you're signed straight out | `WEB_ORIGINS` or `BETTER_AUTH_URL` doesn't match the real addresses, or `AUTH_COOKIE_SECURE` isn't `true` |
| Web page loads but every action fails | `VITE_API_URL` wasn't set as a **build** variable; set it and redeploy the web app |
| Build killed / out of memory | The server has under 2 GB free; use a larger plan or stop other builds |
