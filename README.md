# تک‌نووا (TechNova)

فروشگاه اینترنتی لوازم دیجیتال (موبایل، تبلت، لپ‌تاپ و گجت‌های هوشمند) با **SvelteKit 3** و **Svelte 5**؛ طراحی دوبعدی، فارسی و کاملاً راست‌چین، همراه با پنل مدیریت و Docker.

> این پروژه یک نمونه‌کار است و درگاه پرداخت واقعی ندارد.

## امکانات

**فروشگاه**
- صفحه اصلی، لیست محصولات با فیلتر (دسته، برند، قیمت، موجودی، تخفیف)، مرتب‌سازی، جستجو و صفحه‌بندی؛ همه در URL
- صفحه محصول با گالری، مشخصات فنی و محصولات مرتبط
- سبد خرید (ذخیره در مرورگر)، ثبت سفارش و کد پیگیری
- ثبت‌نام، ورود و حساب کاربری با تاریخچه سفارش‌ها
- حالت تیره و روشن، ارقام و تاریخ شمسی

**پنل مدیریت** (`/admin`)
- داشبورد با نمودار فروش، وضعیت سفارش‌ها و هشدار کم‌موجودی
- مدیریت محصولات (افزودن، ویرایش، حذف، فعال/غیرفعال، آپلود چند تصویر)
- مدیریت دسته‌بندی‌ها، سفارش‌ها (تغییر وضعیت با قوانین مجاز) و کاربران

**فنی**
- Drizzle ORM + PostgreSQL با مایگریشن و seed خودکار
- ثبت سفارش در Transaction و کسر موجودی شرطی؛ لغو سفارش موجودی را برمی‌گرداند
- هش رمز با scrypt، سشن در دیتابیس، محدودیت تلاش ورود، هدرهای امنیتی
- SEO: OpenGraph، JSON-LD، sitemap.xml، robots.txt
- فونت محلی (بدون CDN و Google Fonts)؛ مناسب سرورهای داخل ایران

## تکنولوژی‌ها

SvelteKit 3 · Svelte 5 (Runes) · TypeScript · Tailwind CSS 4 · Drizzle ORM · PostgreSQL · Docker

## اجرا با Docker

```bash
cp .env.example .env
docker compose up -d --build
```

سایت روی `http://localhost:3000` بالا می‌آید. مایگریشن‌ها، داده‌ی نمونه و ادمین اولیه خودکار ساخته می‌شوند.

## اجرای توسعه

پیش‌نیاز: Node.js 22 به بالا و Docker.

```bash
cp .env.example .env
docker compose up -d db      # فقط دیتابیس (پورت 55432)
npm install
npm run db:generate          # ساخت مایگریشن‌ها (بعد از تغییر اسکیما)
npm run dev
```

| دستور | کاربرد |
|---|---|
| `npm run db:generate` | ساخت مایگریشن از روی اسکیما |
| `npm run db:studio` | مشاهده دیتابیس در Drizzle Studio |
| `npm run db:seed` | افزودن داده‌ی نمونه |
| `npm run db:reset` | پاک کردن و ساخت دوباره‌ی داده‌ی نمونه |
| `npm run check` | بررسی تایپ‌ها |

## ورود به پنل مدیریت

آدرس: `/admin`

| | |
|---|---|
| ایمیل | `admin@technova.ir` |
| رمز | `Admin@12345` |

برای سرور واقعی حتماً `ADMIN_EMAIL` و `ADMIN_PASSWORD` را در `.env` عوض کن (قبل از اولین اجرا).

## متغیرهای محیطی

| متغیر | توضیح |
|---|---|
| `DATABASE_URL` | آدرس اتصال PostgreSQL |
| `DB_PASSWORD` | رمز دیتابیس در Docker Compose |
| `ORIGIN` | آدرس عمومی سایت (لازم برای فرم‌ها در production) |
| `UPLOAD_DIR` | مسیر ذخیره‌ی تصاویر (پیش‌فرض `uploads`) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | ادمین اولیه |

## دیپلوی روی سرور (پشت Nginx)

۱. در `.env` سرور مقدارها را تنظیم کن:

```
ORIGIN=https://shop.example.ir
DB_PASSWORD=<یک رمز قوی>
ADMIN_EMAIL=you@example.ir
ADMIN_PASSWORD=<یک رمز قوی>
```

۲. در `docker-compose.yml` برای سرویس `web` این متغیرها را اضافه کن تا IP واقعی کاربر (برای محدودیت ورود) از Nginx خوانده شود. **فقط وقتی پشت Nginx هستی:**

```yaml
      ADDRESS_HEADER: X-Forwarded-For
      XFF_DEPTH: 1
```

۳. پورت دیتابیس را به بیرون باز نگذار؛ خط `ports` سرویس `db` را حذف کن.

۴. نمونه‌ی تنظیم Nginx:

```nginx
server {
    listen 80;
    server_name shop.example.ir;
    client_max_body_size 20m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

۵. بعد از فعال کردن HTTPS (مثلاً با certbot) `ORIGIN` باید با `https://` شروع شود.

۶. بکاپ: داده‌ها در volumeهای `technova_pgdata` (دیتابیس) و `technova_uploads` (تصاویر) هستند.

## ساختار پروژه

```
src/
  lib/
    components/   کامپوننت‌های فروشگاه، پنل ادمین و UI
    server/       دیتابیس، کوئری‌ها، احراز هویت، آپلود (فقط سرور)
    stores/       سبد خرید، تم، Toast (Svelte 5 runes)
  routes/         صفحه‌ها، endpointها و پنل /admin
drizzle/          مایگریشن‌های دیتابیس
```