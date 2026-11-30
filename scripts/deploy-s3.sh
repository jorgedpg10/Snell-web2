#!/usr/bin/env bash
# Despliega el sitio estático a S3 e invalida la caché de CloudFront.
# Uso: BUCKET=snell.com.ec DISTRIBUTION_ID=E123ABC ./scripts/deploy-s3.sh
set -euo pipefail
: "${BUCKET:?Define BUCKET}"
: "${DISTRIBUTION_ID:?Define DISTRIBUTION_ID}"

npm ci
npm run build

# Assets con hash: caché de 1 año
aws s3 sync out/_next "s3://$BUCKET/_next" --delete \
  --cache-control "public, max-age=31536000, immutable"

# HTML y demás: siempre revalidar
aws s3 sync out "s3://$BUCKET" --delete --exclude "_next/*" \
  --cache-control "public, max-age=0, must-revalidate"

aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*"
echo "✔ Desplegado en https://$BUCKET"
