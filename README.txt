FREE STYLE SENS - نسخه اصلاح‌شده برای Cloudflare Workers

این بسته برای همان Worker فعلی شماست و سایت را از صفر نمی‌سازد.
ویژگی‌های نسخه قبلی حفظ شده‌اند و مسیرهای زیر اضافه شده‌اند:
- /sitemap.xml
- /robots.txt
- فایل تأیید گوگل قبلی

روش نصب:
1) در Cloudflare وارد Worker مربوط به آدرس im.dn-purya.workers.dev شوید.
2) وارد Edit code شوید.
3) فایل worker.js را باز کنید و محتوای آن را با worker.js داخل این بسته جایگزین کنید.
4) Deploy را بزنید.

بعد از Deploy این سه آدرس را در مرورگر باز کنید و مطمئن شوید محتوا نمایش داده می‌شود:
https://im.dn-purya.workers.dev/
https://im.dn-purya.workers.dev/sitemap.xml
https://im.dn-purya.workers.dev/robots.txt

سپس در Google Search Console > Sitemaps فقط این را ثبت کنید:
sitemap.xml

نکته: sitemap.xml داخل Worker از مسیر /sitemap.xml ارائه می‌شود؛ لازم نیست آن را جداگانه در Cloudflare آپلود کنید.
