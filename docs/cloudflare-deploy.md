# ขึ้นเว็บจริงบน Cloudflare Pages (ยังไม่ได้ทำ เตรียมไว้)

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > เลือก repo `pkim-website`, branch `main`
2. Build settings
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: ไม่ต้องใส่ (โค้ดตั้งโดเมนเป็น `https://goldenluxcurtain.com` ไว้แล้ว และไม่ต้องใส่ `BASE_PATH`)
   - `NODE_VERSION` = `22`
3. Custom domains > ผูกโดเมนของร้าน
4. หลังขึ้นแล้ว
   - ปิด GitHub Pages (Settings > Pages) หรือลบ workflow deploy เพื่อไม่ให้มีเว็บซ้ำสองที่
   - ส่ง `https://<โดเมน>/sitemap.xml` ใน Google Search Console
   - ผูก Google Business Profile ให้ลิงก์มาที่โดเมนใหม่

SEO/AEO/GEO ที่มีในเว็บแล้ว: meta description, canonical, hreflang th/en, Open Graph (รูปตอนแชร์ LINE/Facebook), JSON-LD LocalBusiness (ที่อยู่ พิกัด เบอร์ เวลาเปิด) + Breadcrumb, `sitemap.xml`, `robots.txt`, `llms.txt` (สรุปร้านสำหรับ AI). ทุกลิงก์อิงจาก `SITE_URL` จึงเปลี่ยนโดเมนได้โดยไม่ต้องแก้โค้ด
