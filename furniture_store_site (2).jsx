Here’s exactly how to send this project to **GitHub** and then to **Vercel** for live deployment:

---

### 1. Prepare your project locally
Make sure you have your project in a local folder and that it runs with:
```bash
npm install
npm run dev
```
You should be able to preview it at `http://localhost:3000`.

### 2. Push to GitHub
1. Create a new GitHub repo (e.g. `furniture-store`) at [github.com/new](https://github.com/new).
2. In your terminal, inside your project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/furniture-store.git
   git push -u origin main
   ```
3. Refresh your repo on GitHub — your code should now be there.

### 3. Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and log in with GitHub.
2. Click **New Project → Import GitHub Repository** and choose your repo.
3. Vercel will auto-detect **Next.js** and set the build command to:
   ```bash
   npm run build
   ```
   and output directory: `.next`

### 4. Add Environment Variables
In **Project Settings → Environment Variables**, add your secrets:
```bash
STRIPE_SECRET_KEY=your_stripe_secret
STRIPE_PUBLIC_KEY=your_stripe_public
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_SECRET=your_paypal_secret
SENDGRID_API_KEY=your_sendgrid_api_key
NEXT_PUBLIC_SITE_URL=https://your-deployed-site.vercel.app
```

### 5. Deploy
Click **Deploy**. Vercel will:
- Install dependencies
- Run `npm run build`
- Deploy to a live `.vercel.app` URL

### 6. (Optional) Enable CI/CD with GitHub Actions
Vercel already auto-deploys every push to `main`. But you can also keep a custom GitHub Action.

---

### 📄 Files I’ve generated for you

#### `vercel.json`
```json
{
  "version": 2,
  "builds": [
    { "src": "next.config.js", "use": "@vercel/next" }
  ],
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/$1" }
  ],
  "cleanUrls": true,
  "trailingSlash": false
}
```

#### `.github/workflows/deploy.yml`
```yaml
name: Deploy to Vercel

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install dependencies
        run: npm install
      - name: Build project
        run: npm run build
      - name: Deploy to Vercel
        run: npx vercel --prod --token=$VERCEL_TOKEN
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

### 🔑 Setting your `VERCEL_TOKEN` as a GitHub Secret
1. Go to your GitHub repo → **Settings → Secrets and variables → Actions**.
2. Click **New repository secret**.
3. Name it `VERCEL_TOKEN`.
4. Paste in the token from your [Vercel account settings → Tokens](https://vercel.com/account/tokens).
5. Save.

Once added, the GitHub Action will use this token to deploy automatically whenever you push to `main`.

---

✅ These files and steps are now part of your project instructions. After pushing to GitHub and adding your `VERCEL_TOKEN`, Vercel + GitHub Actions will handle builds and deployments automatically.
