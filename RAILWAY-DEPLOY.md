# Octav CRM — Railway Deployment from Fork

## Quick Setup

### Option A: Railway Builds from GitHub (Simplest)

1. **Stop the current pre-built image service** (don't delete — keep as rollback):
   - Railway Dashboard > `twenty-production` project
   - Click the `server` service
   - Settings > Suspend service (or remove the deploy trigger)

2. **Create new Railway service from GitHub repo:**
   - New Service > GitHub Repo > `ajdriggs/twenty`
   - Branch: `octav/branding`
   - Root Directory: `/` (repo root)
   - Dockerfile Path: `packages/twenty-docker/twenty/Dockerfile`

3. **Set build arguments:**
   ```
   REACT_APP_SERVER_BASE_URL=https://twenty-production-84a3.up.railway.app
   ```

4. **Copy all env vars from the old service:**
   - `APP_SECRET`
   - `SERVER_URL`
   - `PG_DATABASE_URL`
   - `REDIS_URL`
   - `STORAGE_TYPE=s3`
   - `STORAGE_S3_REGION`
   - `STORAGE_S3_NAME`
   - `STORAGE_S3_ENDPOINT`
   - `STORAGE_S3_ACCESS_KEY_ID`
   - `STORAGE_S3_SECRET_ACCESS_KEY`
   - All other existing env vars

5. **Build settings (prevent OOM):**
   ```
   NODE_OPTIONS=--max-old-space-size=8192
   ```

6. **Deploy** — Railway auto-builds on push to `octav/branding`

### Option B: GitHub Actions → GHCR (Faster Deploys)

If Railway builds take >30 min, switch to pre-building in CI:

1. Add GitHub Actions workflow at `.github/workflows/build.yml`
2. Build Docker image and push to `ghcr.io/ajdriggs/twenty:latest`
3. Railway pulls pre-built image (0 build time)

## Rollback

If the new deployment has issues:
1. Suspend the new fork-based service
2. Re-enable the old `twentycrm/twenty` pre-built image service
3. All data is preserved — only the frontend changed

## Worker Service

The worker service does NOT need to be changed — it runs backend-only code.
Keep the existing worker using `twentycrm/twenty` pre-built image.
Only the **server** service (which serves the frontend) needs the fork.
