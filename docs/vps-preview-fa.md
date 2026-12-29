# پیش‌نمایش خصوصی پارسا روی VPS لینوکسی

این بسته فقط برای بررسی داخلی فاز اول است. صفحهٔ اصلی و صفحهٔ تور مشهد به چهار زبان در دسترس‌اند. انتخاب مسافر به بخش تماس همان صفحه منتقل می‌شود. اطلاعاتی ثبت یا ارسال نمی‌شود. در این مرحله فرانت‌اند از FastAPI، پایگاه داده، ایمیل و پنل مدیریت مستقل است.

هیچ دستوری در این راهنما روی VPS شما اجرا نشده است. پیش از انتقال، اجازهٔ صاحب محتوا برای نمایش خصوصی عکس‌ها و نشان را بررسی کنید. بسته را در پوشهٔ سایت فعلی یا در مسیر عمومی وب قرار ندهید. از فایل `compose.yaml` و دستورهای توسعه برای این اجرا استفاده نکنید.

## ۱. سازگاری و ظرفیت

روی سرور مشخصات را با این دستورها بررسی کنید.

```bash
uname -m
getconf GNU_LIBC_VERSION
node -p "process.version + ' ' + process.platform + ' ' + process.arch"
command -v node
free -h
df -h /srv
ss -ltn 'sport = :3100'
```

- بستهٔ آماده برای Linux با معماری `x86_64` و glibc است. آن را با Node.js نسخهٔ ۲۴ روی لینوکس آزمایش کردیم. برای ARM یا Alpine بستهٔ تازه در محیط همسان بسازید. مسیر Node در فایل سرویس `/usr/bin/node` است.
- برای شروع بررسی داخلی با ترافیک کم و ساخت بسته خارج از سرور، ۲ هستهٔ مجازی، ۲ گیگابایت رم و ۲۰ گیگابایت فضای SSD پیشنهاد اولیه است. این عددها حاصل تست بار نیستند. بستهٔ فشرده حدود ۲۵ و پس از باز کردن حدود ۷۶ مِبی‌بایت است. برای کش عکس‌ها و نگهداری نسخهٔ قبلی فضای جدا در نظر بگیرید.
- پورت ۳۱۰۰ باید روی خود سرور آزاد باشد. دسترسی عمومی به آن باز نکنید. تنها کاربران مورد اعتماد سرور باید به سرویس محلی دسترسی داشته باشند. در میزبانی مشترک از محیط مجزا استفاده کنید.
- پیش از خرید، هزینهٔ تمدید، ترافیک، نسخهٔ پشتیبان، بازیابی، پشتیبانی و مالک حساب را به‌صورت مکتوب از تأمین‌کننده بگیرید. محل سرور، ارائه‌دهنده و قیمت مشخص نشده‌اند.

## ۲. آماده‌سازی بسته

اگر از خروجی آزمایش‌شده در `artifacts/` استفاده می‌کنید، ساخت مجدد لازم نیست. برای ساخت نسخهٔ تازه در محیط تمیز از ریشهٔ پروژه اجرا کنید.

```bash
(cd frontend && npm ci)
bash deploy/build-preview.sh
```

اسکریپت پس از بررسی کد و ساخت نسخهٔ مستقل، تصاویر، فونت‌ها و فایل‌های استاتیک را همراه برنامه بسته‌بندی می‌کند. هر بار شناسهٔ ساخت جدید است. فقط آرشیو منتخب و فایل `.sha256` متناظر را همراه دو فایل اجرایی زیر انتقال دهید. پوشهٔ پروژه، فایل‌های محیطی، کلیدها و دیتابیس را ارسال نکنید.

دستورهای نمونه برای حساب کاربری مجاز روی سروری است که از قبل در اختیار دارید. در رایانهٔ خود نام حساب و نشانی سرور را جایگزین کنید. در اولین اتصال، اثر انگشت میزبان را با اطلاعات تأمین‌کننده تطبیق دهید.

```bash
VPS='USER@HOST'
FILE='parsa-preview-linux-x64-UbnFrIhn1Td00OKOoT3-7.tar.gz'
ssh "$VPS" 'mkdir -p -m 700 ~/parsa-incoming'
scp "artifacts/$FILE" "artifacts/$FILE.sha256" deploy/parsa-preview.service deploy/check-preview.mjs "$VPS:parsa-incoming/"
```

## ۳. آزمایش موقت روی سرور

در نشست SSH با حساب عادی این دستورها را اجرا کنید. مقدار FILE را هنگام تعویض نسخه به‌روز کنید. کد SHA-256 را با نسخهٔ اصلی در رایانهٔ خود مقایسه کنید. در صورت ناهماهنگی یا هر خطا ادامه ندهید.

```bash
set -e
cd ~/parsa-incoming
FILE='parsa-preview-linux-x64-UbnFrIhn1Td00OKOoT3-7.tar.gz'
sha256sum -c "$FILE.sha256"
RUN="$(mktemp -d "$HOME/parsa-incoming/run.XXXXXXXX")"
tar --no-same-owner -xzf "$FILE" -C "$RUN"
HOSTNAME=127.0.0.1 PORT=3100 NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 node "$RUN/server.js"
```

در ترمینال دوم روی رایانهٔ خود، با همان حساب یک تونل SSH بسازید. تا وقتی بازبینی ادامه دارد این دو ترمینال را باز نگه دارید.

```bash
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8310:127.0.0.1:3100 USER@HOST
```

از [صفحهٔ فارسی](http://127.0.0.1:8310/fa/) شروع کنید. برای سه زبان دیگر مسیرهای `/ar/`، `/fr/` و `/en/` را باز کنید. در ترمینال سوم روی رایانهٔ خود از ریشهٔ پروژه تست خودکار بگیرید.

```bash
PORT=8310 node deploy/check-preview.mjs
```

برای پایان تست موقت، در ترمینال برنامه و تونل از Ctrl+C استفاده کنید. این روش تغییری در DNS، گواهی سایت، ایمیل یا وب‌سرور موجود ایجاد نمی‌کند.

## ۴. اجرای ماندگار اختیاری با systemd

این بخش فقط برای مدیر مجاز VPS دارای systemd است. ابتدا تست موقت را متوقف کنید. در مثال زیر فرض شده مسیر و کاربر `parsa-preview` مختص همین برنامه هستند. قبل از نصب اولیه بررسی کنید که نام‌ها و مسیرها از قبل در اختیار سرویس دیگری نباشند. واحد سرویس را بازرسی کنید و فقط از Node نصب‌شده در مسیر سیستمی مورد اعتماد استفاده کنید.

```bash
sudo useradd --system --user-group --home-dir /nonexistent --shell /usr/sbin/nologin parsa-preview
sudo install -d -m 0755 /srv/parsa-preview/releases
sudo install -m 0644 ~/parsa-incoming/parsa-preview.service /etc/systemd/system/parsa-preview.service
sudo systemctl daemon-reload
```

برای فعال کردن یک نسخه، از بستهٔ تأییدشدهٔ مرحلهٔ ۳ استفاده کنید. در نصب‌های بعدی نام فایل را تغییر دهید. هر نسخه باید مسیر جدید داشته باشد. در نسخه‌های بعدی مسیر قبلی را برای بازگشت یادداشت کنید.

```bash
set -e
cd ~/parsa-incoming
FILE='parsa-preview-linux-x64-UbnFrIhn1Td00OKOoT3-7.tar.gz'
sha256sum -c "$FILE.sha256"
RUN="$(mktemp -d "$HOME/parsa-incoming/install.XXXXXXXX")"
tar --no-same-owner -xzf "$FILE" -C "$RUN"
BASE=/srv/parsa-preview
RELEASE="$BASE/releases/${FILE%.tar.gz}"
test -f "$RUN/server.js"
sudo mkdir "$RELEASE"
sudo cp -R "$RUN/." "$RELEASE/"
sudo chown -R root:parsa-preview "$RELEASE"
sudo chmod -R u=rwX,g=rX,o= "$RELEASE"
sudo chown parsa-preview:parsa-preview "$RELEASE/.next/cache"
readlink -e "$BASE/current" || true
sudo ln -s "$RELEASE" "$BASE/current.new"
sudo mv -Tf "$BASE/current.new" "$BASE/current"
sudo systemctl enable parsa-preview.service
sudo systemctl restart parsa-preview.service
sleep 3
sudo systemctl is-active parsa-preview.service
ss -ltn 'sport = :3100'
node ~/parsa-incoming/check-preview.mjs
```

به راه‌اندازی چند ثانیه فرصت دهید. پس از شروع، فقط نشانی `127.0.0.1:3100` باید در حالت شنود باشد. تست تونل و مرورگر را تکرار کنید. در صورت خطا، وضعیت سرویس و گزارش‌های محلی را بررسی کنید. اطلاعات حساس را ارسال نکنید.

## ۵. توقف یا بازگشت

برای توقف پیش‌نمایش روی اولین نصب از دستور زیر استفاده کنید.

```bash
sudo systemctl disable --now parsa-preview.service
```

اگر نسخهٔ سالم قبلی دارید، مسیر ثبت‌شده را جایگزین کرده و پس از بازگشت تست را تکرار کنید. این روش فقط فایل‌های فرانت‌اند را برمی‌گرداند.

```bash
set -e
BASE=/srv/parsa-preview
PREVIOUS='/srv/parsa-preview/releases/PREVIOUS_RELEASE'
sudo test -f "$PREVIOUS/server.js"
sudo ln -s "$PREVIOUS" "$BASE/current.new"
sudo mv -Tf "$BASE/current.new" "$BASE/current"
sudo systemctl restart parsa-preview.service
sleep 3
node ~/parsa-incoming/check-preview.mjs
```

## ۶. شرایط انتشار عمومی

- مقصدهای تأییدشدهٔ تماس، شماره‌ها و نشانی‌ها را دریافت و آزمایش کنید. نسخهٔ فعلی هیچ کانال فعال استعلامی ندارد.
- صفحات کامل، سیاست حریم خصوصی، فرم‌های مسافر و همکاری، اعتبارسنجی، کنترل هرزنامه، ثبت و پیگیری درخواست‌ها و دریافت واقعی در صندوق‌های تأییدشدهٔ پارسا باید تکمیل شوند. نوع درخواست، زبان و نام تور در ایمیل بررسی شوند.
- پنل مدیریت، نقش‌های دسترسی، انتشار مستقل زبان‌ها، مجوز تصاویر و نشان، متن‌ها و ترجمه‌ها را تأیید کنید. برنامهٔ نمونهٔ سفر تا تأیید منتشر نشود.
- قبل از انتشار، HTTPS و پراکسی معکوس Nginx، حفاظت از API، حساب محدود پایگاه داده، پایش، مسئول نگهداری، پشتیبان خارج از سرور و بازیابی واقعی را بررسی کنید. دسترسی به پیش‌نمایش را محدود نگه دارید. تنظیمات منع نمایه‌سازی جای کنترل دسترسی را نمی‌گیرند.
- فقط پس از تأیید، برای زبان‌ها و صفحات منتشرشده نقشهٔ سایت و دستورهای نمایه‌سازی بسازید. اکنون همهٔ صفحات پیش‌نویس‌اند.
- قبل از انتقال مجاز، از سایت و تنظیمات فعلی نسخهٔ پشتیبان قابل بازیابی بگیرید. رکوردهای ایمیل از جمله MX و TXT مربوط به SPF، DKIM و DMARC حفظ شوند. دریافت و ارسال ایمیل پس از انتقال مجدداً آزموده شود. برای این پیش‌نمایش به تغییر دامنه نیازی نیست.

راهنمای رسمی [خروجی مستقل Next.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) و [اجرای Next.js پشت پراکسی](https://nextjs.org/docs/app/guides/self-hosting) مبنای روش اجراست. برای تفاوت کنترل دسترسی و نمایه‌سازی، [راهنمای Google](https://developers.google.com/search/docs/crawling-indexing/control-what-you-share) را ببینید.
