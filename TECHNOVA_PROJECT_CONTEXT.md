# TechNova (تک‌نووا) — Project Context

> این فایل خلاصه‌ی کامل پروژه است. اول هر چت جدید با یک AI (یا داخل Project Knowledge) بگذار تا بدون توضیح اضافه بتواند پروژه را توسعه بدهد.

---

## ۰. دستورالعمل برای AI (حتماً بخوان)

من (Sohilpro) روی این پروژه کار می‌کنم و می‌خواهم آن را توسعه بدهم. موقع کمک به من:

1. **همیشه فارسی جواب بده.** کد و نام‌ها انگلیسی بمانند.
2. من روی **ویندوز** هستم؛ همه‌ی دستورهای ترمینال را برای **CMD** بنویس (نه bash).
3. هر تغییر را **قدم‌به‌قدم** و با **مسیر دقیق فایل** بده. فایل‌های جدید را **کامل** بنویس؛ برای ویرایش فایل‌های موجود، یا کل فایل را بده یا دقیقاً بگو کدام بخش را با چه چیزی عوض کنم.
4. پروژه روی **SvelteKit 3** است که ممکن است بعد از دانش آموزشی تو منتشر شده باشد. **حدس نزن؛ اگر ابزار جستجو داری مستندات رسمی را چک کن** (https://svelte.dev/docs/kit). قواعد بخش ۴ این فایل را رعایت کن.
5. قبل از اضافه کردن پکیج جدید بپرس یا توضیح بده چرا لازم است. سرور نهایی روی **ایران** است: از CDN خارجی، Google Fonts و سرویس‌های تحریم‌شده استفاده نکن.
6. اگر تغییر اسکیمای دیتابیس لازم است، مراحل `db:generate` را هم بنویس.
7. UI باید **فارسی، راست‌چین (RTL)** و سازگار با Dark Mode باشد و از سیستم طراحی موجود (بخش ۸) استفاده کند.

---

## ۱. پروژه چیست؟

فروشگاه اینترنتی لوازم دیجیتال (موبایل، تبلت، لپ‌تاپ، ساعت هوشمند، هدفون و اسپیکر، گیمینگ) به‌عنوان **نمونه‌کار SvelteKit** برای نمایش به کارفرما. طراحی دوبعدی، شیک، فارسی و RTL. شامل فروشگاه کامل + پنل مدیریت + Docker.

- نام: **TechNova / تک‌نووا** (پوشه‌ی پروژه: `technova`)
- درگاه پرداخت **واقعی ندارد** (نمونه‌کار)؛ ارسال رایگان است.
- داده‌ی نمونه: ۶ دسته و ۱۶ محصول (seed خودکار).

---

## ۲. استک و نسخه‌ها

| بخش | تکنولوژی (نسخه‌ی نصب‌شده) |
|---|---|
| فریم‌ورک | `@sveltejs/kit ^3.2.0`، `svelte ^5.57` (Runes) |
| ابزار build | `vite ^8.3`, `@sveltejs/adapter-node ^6.0` |
| استایل | `tailwindcss ^4.3` + `@tailwindcss/vite` (+ forms, typography) |
| زبان | `typescript ^6` |
| دیتابیس | PostgreSQL 17 + `drizzle-orm ^0.45` + `drizzle-kit ^0.31` + `postgres ^4.3` (postgres.js) |
| آیکون | `@lucide/svelte` |
| فونت | `@fontsource-variable/vazirmatn` (محلی، بدون CDN) |
| ابزار dev | `tsx`, `dotenv`, `eslint`, `prettier`, `svelte-check` |
| دیپلوی | Docker (multi-stage, node:22-alpine) + Docker Compose |

نکته: **هیچ فایل `svelte.config.js` وجود ندارد** (در SvelteKit 3 تنظیمات داخل `vite.config.ts` است و ما چیز خاصی در آن نداریم جز adapter-node).

---

## ۳. ساختار پوشه‌ها

```
technova/
├─ Dockerfile                 build چندمرحله‌ای؛ ARG DATABASE_URL فقط برای build
├─ docker-compose.yml         سرویس‌های web و db + volumeها
├─ drizzle.config.ts          تنظیم drizzle-kit (خروجی ./drizzle)
├─ drizzle/                   مایگریشن‌های SQL (باید در git باشد)
├─ package.json               شامل "imports": { "#lib/*": "./src/lib/*" }
├─ scripts/migrate-lib.mjs    اسکریپت یک‌بارمصرف تبدیل $lib → #lib (دیگر لازم نیست)
├─ uploads/                   تصاویر آپلودشده (در git نیست)
├─ .env / .env.example
├─ README.md
└─ src/
   ├─ app.html                lang="fa" dir="rtl" + اسکریپت جلوگیری از پرش تم
   ├─ app.css                 Tailwind 4 + @theme (رنگ‌ها، فونت) + utilityهای سفارشی
   ├─ app.d.ts                App.Locals.user
   ├─ env.ts                  تعریف متغیرهای محیطی (DATABASE_URL) با defineEnvVars
   ├─ hooks.server.ts         init (migrate+seed+admin)، handle (سشن، گارد ادمین، هدرهای امنیتی)
   ├─ lib/
   │  ├─ admin.ts             ثوابت و نوع فرم محصول (ADMIN_PAGE_SIZE=15, MAX_IMAGES=6)
   │  ├─ icons.ts             getCategoryIcon(key)، categoryIconKeys
   │  ├─ listing.ts           پارس پارامترهای URL لیست محصولات، SORTS، PAGE_SIZE=12، normalizeDigits
   │  ├─ orders.ts            وضعیت‌ها، برچسب فارسی، استایل، ORDER_TRANSITIONS
   │  ├─ types.ts             ProductListItem, CategoryWithCount
   │  ├─ utils.ts             formatPrice, toFa, discountPercent, formatDate (تاریخ شمسی)
   │  ├─ components/
   │  │  ├─ ui/               Button, Breadcrumb, Pagination, Toaster
   │  │  ├─ layout/           Header, Footer
   │  │  ├─ shop/             ProductCard
   │  │  └─ admin/            ProductForm, BarChart (SVG)
   │  ├─ stores/              cart.svelte.ts, theme.svelte.ts, toast.svelte.ts
   │  └─ server/              ⚠ فقط سرور
   │     ├─ db/               index.ts (getDb lazy)، schema.ts، migrate.ts، seed.ts (CLI)،
   │     │                    seed-data.ts، errors.ts (pgCode)
   │     ├─ auth/             password.ts (scrypt)، session.ts، rate-limit.ts
   │     ├─ admin/            product-form.ts (پارس و اعتبارسنجی فرم محصول)
   │     ├─ queries/          products, orders, users, admin, admin-orders, admin-users
   │     └─ uploads.ts        ذخیره و حذف امن تصاویر
   └─ routes/
      ├─ +layout.svelte / +layout.server.ts   (هدر/فوتر؛ در /admin پنهان)، user را به همه‌ی صفحه‌ها می‌دهد
      ├─ +page.svelte / +page.server.ts       صفحه اصلی
      ├─ +error.svelte                        صفحه خطای فارسی
      ├─ products/ (+page, [slug]/+page)      لیست با فیلتر + جزئیات محصول
      ├─ cart/                                سبد خرید (کلاینت)
      ├─ checkout/ (+page, +page.server.ts)   تسویه حساب + action ثبت سفارش
      ├─ order/[code]/                        تایید و نمایش سفارش با کد پیگیری
      ├─ login/ register/ logout/(+server)    احراز هویت
      ├─ account/                             حساب کاربر و سفارش‌هایش
      ├─ about/                               درباره پروژه
      ├─ healthz/ sitemap.xml/ robots.txt/    endpointهای فنی و SEO
      ├─ uploads/[file]/+server.ts            سرو تصاویر آپلودشده
      └─ admin/                               پنل مدیریت (لایه‌ی جدا با سایدبار)
         ├─ +layout.svelte, +page (داشبورد)
         ├─ products/ (+page, new/, [id]/)
         ├─ categories/
         ├─ orders/ (+page, [id]/)
         └─ users/
```

---

## ۴. قراردادهای کدنویسی (⚠ مخصوص SvelteKit 3)

1. **ایمپورت داخلی با `#lib` و پسوند**، نه `$lib`:
   - فایل `.ts` → پسوند `.js` : `import { formatPrice } from '#lib/utils.js'`
   - فایل `.svelte` → همان `.svelte` : `import Button from '#lib/components/ui/Button.svelte'`
   - فایل `.svelte.ts` → `.svelte.js` : `import { cart } from '#lib/stores/cart.svelte.js'`
   - پوشه با index → `#lib/server/db/index.js`
   - (داخل `src/lib/server/db/*` بعضی importها نسبی و بدون پسوند هستند چون با `tsx` هم اجرا می‌شوند؛ این عمدی است.)
2. **متغیرهای محیطی**: در `src/env.ts` با `defineEnvVars` تعریف می‌شوند و در کد سرور با `import { DATABASE_URL } from '$app/env/private'` خوانده می‌شوند. ماژول‌های `$env/*` و `$app/environment` منسوخ هستند. `building` از `$app/env` می‌آید.
3. **نوع‌های hook** از `@sveltejs/kit/hooks` (`Handle`, `ServerInit`). `error`, `redirect`, `fail`, `json` از `@sveltejs/kit`.
4. **`page` از `$app/state`** (نه stores). `page.url` فقط‌خواندنی است؛ برای ساخت URL قابل‌تغییر: `new URL(page.url.href)`.
5. **Svelte 5 Runes**: `$state`, `$derived`, `$effect`, `$props`؛ استورها کلاس با فیلد `$state` در فایل `*.svelte.ts` هستند. `{@render children()}` به‌جای slot.
6. **نوع `SubmitFunction` وجود ندارد**؛ در صفحه‌ها: `type SubmitFn = NonNullable<Parameters<typeof enhance>[1]>`.
7. **فرم‌ها**: `<form method="POST">` + Form Actions در `+page.server.ts` + `use:enhance`. در `fail()` خطاها را به‌صورت `errors: Record<string, string>` برگردان (اگر فقط یک کلید داری cast کن تا TypeScript نوع را اتحادی نکند). مقادیر فرم برای نمایش مجدد در `values` برمی‌گردند (رمز هرگز).
8. **پیام‌ها و UI فارسی** هستند؛ ارقام با `toFa()` / `formatPrice()`؛ تاریخ با `formatDate()` (تقویم شمسی).
9. **RTL**: از ویژگی‌های منطقی استفاده کن: `ms-/me-/ps-/pe-`، `text-start/end`، `inset-s-*`/`inset-e-*`، `border-s/e`. برای فیلدهای عددی/ایمیل/رمز: `dir="ltr"` + `text-end`.
10. **قیمت‌ها** به‌صورت `integer` و به **تومان** ذخیره می‌شوند (سقف ۲ میلیارد). در JSON-LD به ریال (×۱۰) تبدیل می‌شوند.
11. کد داخل `src/lib/server/**` هرگز نباید در کلاینت import شود.
12. بعد از هر تغییر بزرگ: `npm run check` باید صفر خطا بدهد.

---

## ۵. دیتابیس (Drizzle + PostgreSQL)

فایل: `src/lib/server/db/schema.ts`. اتصال: `getDb()` (lazy، با `onnotice` خاموش). مایگریشن‌ها هنگام شروع اپ در hook `init` خودکار اجرا می‌شوند؛ اگر دیتابیس خالی باشد seed می‌شود و اگر ادمینی نباشد ساخته می‌شود.

| جدول | ستون‌های مهم |
|---|---|
| `categories` | id, slug (unique), name, icon (کلید آیکون lucide)، sortOrder |
| `products` | id, slug (unique), name, brand, categoryId→categories (restrict)، description, price, oldPrice?, stock, rating (double)، reviewsCount, badge?, specs (jsonb `Record<string,string>`)، images (jsonb `string[]` از `/uploads/...`)، isFeatured, isActive, createdAt |
| `users` | id, name, email (unique)، passwordHash, role (`customer`\|`admin`)، createdAt |
| `sessions` | id (= SHA-256 توکن)، userId→users (cascade)، expiresAt |
| `orders` | id, userId?→users (set null)، **trackingCode** (unique، `TN-XXXXXXXX`)، status (enum)، total, shippingName, phone, address, createdAt |
| `order_items` | id, orderId→orders (cascade)، productId?→products (set null)، name/price (اسنپ‌شات لحظه‌ی خرید)، quantity |

وضعیت سفارش: `pending → paid → processing → shipped → delivered` و `cancelled`. انتقال‌های مجاز در `ORDER_TRANSITIONS` (`src/lib/orders.ts`): `delivered` و `cancelled` نهایی‌اند.

**بعد از تغییر `schema.ts`:** `npm run db:generate` → سپس `npm run dev` (مایگریشن خودکار اعمال می‌شود). پوشه‌ی `drizzle/` را commit کن.

---

## ۶. جریان‌های مهم

### فروشگاه و لیست محصولات
- پارامترهای URL: `q`, `category` (slug)، `brand` (چندتایی)، `minPrice`, `maxPrice`, `inStock=1`, `onSale=1`, `sort` (`newest|cheapest|expensive|rating|discount`)، `page`.
- `parseListingParams(url)` در `lib/listing.ts` (ارقام فارسی را نرمال می‌کند). کوئری: `searchProducts()` در `queries/products.ts`. فیلترها یک فرم GET هستند که با تغییر چک‌باکس/رادیو/select خودکار ثبت می‌شوند.
- صفحه‌ی محصول شامل JSON-LD، OpenGraph و canonical است.

### سبد خرید (کلاینت)
- `cart` در `stores/cart.svelte.ts`؛ ذخیره در `localStorage` با کلید `technova-cart-v1`؛ سقف ۱۰ عدد برای هر آیتم و حداکثر موجودی.
- API: `init() add(item, qty) setQty(id, qty) remove(id) clear() limit(item)` و مقادیر `count/subtotal/savings/ready/items`.
- `cart.init()` در `+layout.svelte` فراخوانی می‌شود. پیام‌ها با `toast`.

### ثبت سفارش
1. `/checkout` یک فیلد hidden به نام `items` (JSON: `[{productId, quantity}]`) همراه نام، موبایل (`^09\d{9}$`)، آدرس می‌فرستد.
2. Action سرور اعتبارسنجی می‌کند و **فقط شناسه و تعداد را از کلاینت می‌پذیرد**؛ قیمت از دیتابیس می‌آید.
3. `createOrder()` در یک **Transaction**: بررسی موجودی، کسر شرطی موجودی، ساخت سفارش و آیتم‌ها، تولید `trackingCode`.
4. Redirect به `/order/[code]`؛ کلاینت بعد از ناوبری سبد را پاک می‌کند. اگر کاربر وارد شده باشد سفارش به حسابش وصل می‌شود، وگرنه مهمان است.
5. لغو سفارش (ادمین) در Transaction با `FOR UPDATE` انجام می‌شود و موجودی را برمی‌گرداند. این کار غیرقابل برگشت است.

### احراز هویت
- رمز: `scrypt` (Node داخلی) با فرمت `scrypt$<saltHex>$<keyHex>` در `server/auth/password.ts`.
- سشن: توکن تصادفی ۳۲ بایتی در کوکی `session` (httpOnly، sameSite=lax، `secure` فقط روی https)؛ فقط هش SHA-256 توکن در جدول `sessions` است. عمر ۳۰ روز با تمدید خودکار (وقتی کمتر از ۱۵ روز مانده).
- نقش کاربر در هر درخواست از join خوانده می‌شود، پس تغییر نقش فوری اثر می‌کند. `event.locals.user` در `handle` ست می‌شود.
- محدودیت ورود: ۵ تلاش ناموفق در ۱۰ دقیقه به ازای `IP|email` (در حافظه‌ی سرور).
- پارامتر `?redirect=` با `safeRedirect()` فیلتر می‌شود.
- ادمین پیش‌فرض با `ADMIN_EMAIL`/`ADMIN_PASSWORD` (پیش‌فرض دمو: `admin@technova.ir` / `Admin@12345`) فقط وقتی هیچ ادمینی نیست ساخته می‌شود.

### پنل ادمین (`/admin/**`)
- **گارد در `handle` (hooks.server.ts)**: بدون ورود → redirect به `/login?redirect=...`؛ نقش غیر ادمین → 403. چون در hook است، Actionها و endpointها را هم پوشش می‌دهد.
- داشبورد: آمار، نمودار فروش ۱۴ روز (SVG خالص `BarChart`)، توزیع وضعیت، کم‌موجودی‌ها.
- محصولات: لیست/جستجو/صفحه‌بندی، افزودن/ویرایش (فرم مشترک `ProductForm`)، حذف، فعال/غیرفعال، مشخصات فنی پویا، آپلود تا ۶ تصویر.
- دسته‌ها، سفارش‌ها (تب وضعیت، جستجو، تغییر وضعیت)، کاربران (تغییر نقش؛ نقش خودت قابل تغییر نیست).

### آپلود تصویر
- `server/uploads.ts`: حداکثر ۳ مگابایت؛ نوع فایل با magic bytes (JPG/PNG/WebP) تشخیص داده می‌شود؛ نام تصادفی ۳۲ کاراکتری؛ ذخیره در `UPLOAD_DIR` (پیش‌فرض `uploads/`).
- سرو با `routes/uploads/[file]/+server.ts` (cache طولانی، `nosniff`). آدرس‌ها در `products.images` به‌صورت `/uploads/<name>` ذخیره می‌شوند.
- روی Docker حتماً `BODY_SIZE_LIMIT=20M` و volume برای `/app/uploads`.

### امنیت و SEO
- هدرهای امنیتی (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS روی https) در `handle`. مسیرهای خصوصی `X-Robots-Tag: noindex`. CSP پیاده نشده است.
- `/sitemap.xml` و `/robots.txt` پویا هستند. `/healthz` وضعیت دیتابیس را چک می‌کند (برای healthcheck داکر).

---

## ۷. مسیرهای سایت (Routes)

| مسیر | توضیح |
|---|---|
| `/` | صفحه اصلی (هیرو، دسته‌ها، محصولات ویژه) |
| `/products` | لیست با فیلتر/مرتب‌سازی/صفحه‌بندی |
| `/products/[slug]` | جزئیات محصول |
| `/cart`, `/checkout`, `/order/[code]` | سبد، تسویه، تایید سفارش |
| `/login`, `/register`, `/logout` (POST), `/account` | حساب کاربری |
| `/about` | درباره پروژه |
| `/admin`, `/admin/products(/new, /[id])`, `/admin/categories`, `/admin/orders(/[id])`, `/admin/users` | پنل مدیریت |
| `/healthz`, `/sitemap.xml`, `/robots.txt`, `/uploads/[file]` | فنی |

---

## ۸. سیستم طراحی

- Tailwind 4 با `@theme` در `src/app.css`: مقیاس‌های **`brand`** (بنفش-نیلی، 50 تا 900)، **`accent`** (فیروزه‌ای 400/500/600)، **`spark`** (صورتی-قرمز برای تخفیف/خطا 500/600)، سایه‌های `shadow-soft` و `shadow-card`، فونت `Vazirmatn Variable`.
- utilityهای سفارشی: `container-page`, `gradient-brand`, `gradient-text`.
- Dark Mode: کلاس `.dark` روی `<html>` (`@custom-variant dark`)؛ اسکریپت inline در `app.html` از پرش تم جلوگیری می‌کند؛ `theme` store تم را عوض و در localStorage ذخیره می‌کند.
- ظاهر: کارت‌های گرد (`rounded-2xl`)، بوردر ظریف `border-slate-200/80`، پس‌زمینه‌ی `slate-50` / `slate-950`، دکمه‌های گرادیانی.
- کامپوننت‌ها: `Button` (variantهای primary/soft/ghost/outline و sizeهای sm/md/lg، با `href` تبدیل به لینک می‌شود)، `ProductCard`, `Pagination`, `Breadcrumb`, `Toaster`.
- آیکون دسته‌ها با کلید رشته‌ای در دیتابیس (`smartphone, tablet, laptop, watch, headphones, gamepad`) و نگاشت در `lib/icons.ts`.

---

## ۹. متغیرهای محیطی

| متغیر | توضیح |
|---|---|
| `DATABASE_URL` | اتصال PostgreSQL (در `src/env.ts` تعریف شده). لوکال: `postgres://technova:postgres@localhost:55432/technova` |
| `DB_PASSWORD` | رمز دیتابیس برای docker-compose (پیش‌فرض `postgres`) |
| `ORIGIN` | آدرس عمومی سایت؛ برای فرم‌ها (CSRF) در production الزامی است |
| `UPLOAD_DIR` | پوشه‌ی آپلود (در Docker: `/app/uploads`) |
| `BODY_SIZE_LIMIT` | سقف بدنه‌ی درخواست در adapter-node (`20M`) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | ادمین اولیه |
| `ADDRESS_HEADER=X-Forwarded-For`, `XFF_DEPTH=1` | فقط پشت Nginx (برای IP واقعی در محدودیت ورود) |

---

## ۱۰. اجرا و دستورها (CMD)

```cmd
:: توسعه
copy .env.example .env
docker compose up -d db
npm install
npm run db:generate
npm run dev

:: Docker کامل
docker compose up -d --build

:: از صفر شروع کردن (حذف دیتابیس و تصاویر)
docker compose down -v
```

| دستور | کاربرد |
|---|---|
| `npm run dev` | سرور توسعه (پورت ۵۱۷۳) |
| `npm run build` / `npm run check` | بیلد / بررسی تایپ |
| `npm run db:generate` | ساخت مایگریشن بعد از تغییر اسکیما |
| `npm run db:migrate` | اجرای دستی مایگریشن‌ها (در اپ خودکار انجام می‌شود) |
| `npm run db:studio` | Drizzle Studio |
| `npm run db:seed` / `db:reset` | seed / پاک‌سازی و seed دوباره |

**Docker**: سرویس `web` روی `3000`؛ دیتابیس روی هاست با پورت **`55432`** (چون روی ویندوز من Postgreهای دیگر پورت‌های ۵۴۳۲ و ۵۴۳۳ را گرفته‌اند). درون شبکه‌ی Docker، وب با `db:5432` وصل می‌شود. volumeها: `technova_pgdata`, `technova_uploads`. healthcheck وب: `/healthz`.

---

## ۱۱. مشکلات قبلی (تا دوباره تکرار نشوند)

- `$lib` در SvelteKit 3 حذف شده → `#lib` + پسوند (بخش ۴).
- `$env/dynamic/private` منسوخ است و `$app/env/private` هیچ شیء `env` ندارد → متغیرها در `src/env.ts` تعریف شوند و با نام import شوند. Docker build به یک `ARG DATABASE_URL` ساختگی نیاز دارد.
- `password authentication failed for user "technova"`: یا volume با رمز قدیمی ساخته شده (راه‌حل: `ALTER USER` داخل کانتینر یا `docker compose down -v`) یا Postgres دیگری روی ویندوز پورت را گرفته (راه‌حل: پورت `55432`).
- NOTICEهای `schema "drizzle" already exists` ارور نیستند (با `onnotice` خاموش شده‌اند).
- `new URL(page.url)` تایپ‌ارور می‌دهد → `new URL(page.url.href)`.
- بدون `BODY_SIZE_LIMIT` آپلود تصویر در adapter-node رد می‌شود (پیش‌فرض ۵۱۲ کیلوبایت).
- بعد از `docker compose down -v` هم دیتابیس و هم تصاویر آپلودشده پاک می‌شوند.

---

## ۱۲. محدودیت‌های فعلی

- درگاه پرداخت واقعی، ایمیل/پیامک، بازیابی رمز و تایید ایمیل وجود ندارد.
- سبد خرید فقط در مرورگر است (قیمت‌ها هنگام ثبت سفارش از سرور دوباره خوانده می‌شوند، ولی صفحه‌ی سبد ممکن است قیمت قدیمی نشان بدهد).
- `rating` و `reviewsCount` محصولات مقدار ثابت seed هستند (نظر/امتیاز کاربران نداریم).
- محدودیت ورود در حافظه‌ی یک سرور است (برای چند instance به Redis/DB نیاز دارد).
- تصاویر تغییر اندازه/بهینه نمی‌شوند؛ CSP و تست خودکار نداریم.
- ادمین نمی‌تواند آیتم‌های یک سفارش را ویرایش کند و کاربر را حذف کند.

## ۱۳. ایده‌های توسعه (به ترتیب پیشنهاد)

1. اتصال درگاه پرداخت (مثل زرین‌پال) و وضعیت `paid` واقعی
2. نظرات و امتیاز کاربران، علاقه‌مندی‌ها (Wishlist)
3. کد تخفیف و هزینه‌ی ارسال بر اساس شهر
4. تغییر اندازه‌ی تصاویر (sharp/WebP) و چند تصویر در کارت
5. پیامک/ایمیل وضعیت سفارش، بازیابی رمز عبور
6. تست‌ها (Vitest برای کوئری‌ها، Playwright برای جریان خرید)، CSP
7. نسخه‌های محصول (رنگ/حافظه) و موجودی به تفکیک نسخه

---

## ۱۴. قالب پیشنهادی برای درخواست از AI

```
پروژه‌ی من «TechNova» است (فایل Project Context بالا را بخوان).
می‌خواهم این تغییر را اضافه کنم: <توضیح>

لطفاً:
- اول بگو کدام فایل‌ها تغییر می‌کنند و کدام فایل‌ها جدید هستند
- اگر اسکیمای دیتابیس عوض می‌شود مراحل db:generate را بنویس
- کد کامل فایل‌ها را با مسیر دقیق بده، با قراردادهای بخش ۴ (#lib، Svelte 5، RTL، فارسی)
- دستورها را برای CMD بنویس
- در انتها چک‌لیست تست بده
```
