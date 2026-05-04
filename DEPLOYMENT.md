# Deployment guide — Git, GitHub, and production

Use this file when you want to **push the project to Git** and run it **in production** (e.g. on AWS). The main [README.md](./README.md) covers local development and project structure.

---

## 1. Use this folder as the Git repository root

Work only inside the project folder (e.g. `Assignment MERN`), **not** your whole user directory.

1. Open a terminal in the project root (where `package.json` and `client/` / `server/` live).
2. Initialize Git **here** (only if you have not already):

   ```bash
   git init
   ```

3. Optional: if your home folder was accidentally set as a Git repo, do **not** use that repo for this app. Create a **new** repository that only contains this project folder.

---

## 2. What gets committed (and what does not)

**Committed**

- All source under `client/src`, `server/src`, config files, `package.json` / lockfiles, `README.md`, this file, CI workflow, `Procfile`, `.env.example` files.

**Not committed** (see `.gitignore`)

- `node_modules/`
- `**/.env` (secrets)
- `**/dist/` (build output — produced on the server or in CI)
- Log files, editor junk, etc.

Never commit `JWT_SECRET` or database passwords.

---

## 3. First commit and GitHub

1. **Create an empty repository** on [GitHub](https://github.com/new) (no README if you will push an existing project, or allow merge—your choice).

2. In the project root:

   ```bash
   git add .
   git status    # review files
   git commit -m "Initial commit: DSA Sheet MERN app"
   ```

3. Add the remote and push (replace `YOUR_USER` and `YOUR_REPO`):

   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
   git push -u origin main
   ```

4. If GitHub asks for auth, use a [Personal Access Token](https://github.com/settings/tokens) (HTTPS) or SSH keys.

After this, your code is on Git and ready to clone on a server or connect to **GitHub Actions** (this repo already includes a **CI** workflow that builds the client on each push).

---

## 4. Production checklist

Before deploying:

1. **MongoDB Atlas** (or another hosted MongoDB): create a cluster, allow your server IP (or `0.0.0.0/0` for testing only), get the connection string.
2. **Secrets**: generate a long random `JWT_SECRET` (32+ characters), e.g.:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. On the host, set environment variables (not in Git):

   - `NODE_ENV=production`
   - `MONGODB_URI=<atlas connection string>`
   - `JWT_SECRET=<from above>`
   - `PORT` if the platform requires a specific port (e.g. `8080` on Elastic Beanstalk)

4. **Build and start** from the **repository root** (after `git clone` on the server):

   ```bash
   npm ci --prefix client
   npm ci --prefix server
   npm run build
   # create server/.env on the server with the variables above
   npm run seed --prefix server   # first deploy / new database only
   npm start
   ```

   `npm start` runs the Express app, which **serves `client/dist`** if the build step created it. Open the server’s public URL in the browser.

---

## 5. AWS options (summary)

These are common patterns; exact clicks change in the AWS console over time.

### A. EC2 (single Linux instance)

1. Launch EC2, open security group for HTTP (80) and/or HTTPS (443).
2. Install Node.js 20 (or use [nvm](https://github.com/nvm-sh/nvm) with `.nvmrc`).
3. Clone your repo, set `server/.env`, run the build + `npm start` from the root (see section 4).
4. Use **systemd** or **PM2** to keep the process running; put **Nginx** in front for TLS and reverse proxy to `PORT`.

### B. AWS Elastic Beanstalk (Node)

1. Create a Node.js environment.
2. Zip the project (or connect Git). Ensure **`package.json` at the root** defines `"start": "npm run start --prefix server"` (this repo does) and a **`Procfile`** with `web: npm start` (included).
3. Set environment properties in the EB console for `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`.
4. Deployment should run `npm install` (platform-dependent); you may add a **`.ebextensions`** config to run `npm run build` on deploy or build in a pipeline and deploy artifacts—see [AWS EB Node.js docs](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/create_deploy_nodejs.html).

### C. Split hosting (API on EC2/EB, static site on S3 + CloudFront)

1. Deploy the API and set `CLIENT_ORIGIN` to your CloudFront domain (CORS).
2. Build the client with **`VITE_API_URL`** pointing at your API base URL (see `client/.env.example`).
3. Upload `client/dist` to S3 and serve via CloudFront.

---

## 6. Verifying production

- `GET https://YOUR_HOST/api/health` → `{"ok":true}`
- Open the site, register, complete a problem, log out, log in — progress should persist.

---

## 7. Troubleshooting

| Issue | What to check |
|--------|----------------|
| “JWT_SECRET must be set…” | `NODE_ENV=production` requires a real secret in `server/.env`. |
| CORS errors with split hosting | Set `CLIENT_ORIGIN` to the exact frontend origin; build client with correct `VITE_API_URL`. |
| Blank page after deploy | Ensure `npm run build` ran and `client/dist/index.html` exists on the server next to your deployed tree. |
| Mongo connection failed | Atlas IP allowlist, correct URI, `/database` name in the URI if required. |

---

For feature documentation and local dev commands, use **[README.md](./README.md)**.
