# Despliegue en AWS

El sitio es 100% estático (`npm run build` genera `out/`), así que no necesita servidor.
Hay dos caminos; recomiendo la **Opción A** por simplicidad.

---

## Opción A (recomendada): AWS Amplify Hosting

Despliegue automático cada vez que haces `git push`, HTTPS gratis y CDN incluido.
Costo típico para un sitio así: centavos o unos pocos dólares al mes.

1. Sube este proyecto a un repositorio de GitHub (por ejemplo `snell-web`).
2. En la consola de AWS abre **Amplify** → **Create new app** → **GitHub** y autoriza el acceso.
3. Elige el repositorio y la rama `main`. Amplify detecta `amplify.yml` (ya incluido): compila con `npm run build` y publica la carpeta `out`.
4. **Save and deploy**. En 2–3 minutos tendrás una URL tipo `https://main.xxxxx.amplifyapp.com` para revisar.
5. **Dominio propio**: en la app → **Hosting → Custom domains → Add domain** → `snell.com.ec`.
   - Si el dominio está en **Route 53**, Amplify configura todo solo.
   - Si está en otro proveedor (p. ej. NIC.ec, GoDaddy, Cloudflare), Amplify te mostrará:
     - un registro **CNAME** para validar el certificado SSL, y
     - los registros para `snell.com.ec` y `www` apuntando a Amplify.
     Créalos en tu proveedor DNS. La validación tarda de minutos a unas horas.
6. Configura la redirección `www.snell.com.ec` → `snell.com.ec` (Amplify lo ofrece al agregar el dominio).

> Cuando el dominio ya apunte a AWS, puedes desconectarlo de Lovable.

---

## Opción B: S3 + CloudFront (control total, el más barato)

1. **S3**: crea un bucket privado (p. ej. `snell-com-ec-web`) en `us-east-1`. Deja activado "Block all public access".
2. **Certificado**: en **ACM (us-east-1)** solicita un certificado para `snell.com.ec` y `www.snell.com.ec`, validación DNS.
3. **CloudFront**: crea una distribución:
   - Origin: el bucket S3, con **Origin Access Control (OAC)** (acepta que actualice la política del bucket).
   - Default root object: `index.html`
   - Viewer protocol: Redirect HTTP to HTTPS; compresión activada
   - Alternate domain names: `snell.com.ec`, `www.snell.com.ec` + el certificado ACM
   - Error pages: 403 y 404 → `/404.html` con código 404
   - Como el sitio usa `trailingSlash`, agrega una **CloudFront Function** (viewer request) para servir `index.html` en subcarpetas:
     ```js
     function handler(event) {
       var r = event.request;
       if (r.uri.endsWith('/')) r.uri += 'index.html';
       else if (!r.uri.includes('.')) r.uri += '/index.html';
       return r;
     }
     ```
4. **DNS**: apunta `snell.com.ec` y `www` a la distribución (registro ALIAS/A en Route 53, o CNAME/ALIAS en tu proveedor).
5. **Publicar**: con la AWS CLI configurada:
   ```bash
   BUCKET=snell-com-ec-web DISTRIBUTION_ID=EXXXXXXXX ./scripts/deploy-s3.sh
   ```

---

## Después de publicar (SEO)

1. **Google Search Console**: agrega la propiedad `snell.com.ec`, verifica (registro TXT en DNS) y envía `https://snell.com.ec/sitemap.xml`.
2. **Bing Webmaster Tools**: importa desde Search Console.
3. **Google Business Profile**: crea o actualiza la ficha de Snell en Guayaquil con el mismo teléfono y web. Para SEO local es lo que más impacto tiene.
4. Revisa la vista previa en redes con https://www.opengraph.xyz y los datos estructurados con https://search.google.com/test/rich-results
