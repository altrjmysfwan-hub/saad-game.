# لعبة المسابقات الجماعية المباشرة: صاد | SAAD

لعبة مسابقات جماعية تفاعلية باللغة العربية في الوقت الفعلي (Real-Time) تعمل على الجوال والكمبيوتر، مبنية باستخدام **React + Vite + Tailwind CSS + Firebase Firestore**.

## خطوات النشر على GitHub و Vercel في 3 دقائق:

### 1. إعداد قاعدة البيانات (Firebase)
1. ادخل إلى [Firebase Console](https://console.firebase.google.com/) وأنشئ مشروعاً جديداً.
2. من القائمة الجانبية اختر **Build > Authentication** ثم اضغط **Get Started** وفعّل خيار **Anonymous** (الدخول المجهول).
3. اختر **Build > Firestore Database** ثم اضغط **Create database** واختر وضع **Start in test mode** (أو انسخ محتوى ملف `firestore.rules` المرفق في المشروع).
4. من إعدادات المشروع (Project Settings) أضف تطبيق ويب (**Web App `</>`**) وانسخ بيانات `firebaseConfig`.

### 2. رفع المشروع إلى GitHub
1. أنشئ مستودعاً جديداً (Repository) في حسابك على [GitHub](https://github.com/).
2. ارفع جميع ملفات هذا المجلد إلى المستودع.

### 3. النشر على Vercel والحصول على رابط مباشر
1. ادخل إلى [Vercel](https://vercel.com/) وسجل الدخول بحساب GitHub.
2. اضغط **Add New > Project** واختر مستودع `saad-game`.
3. في قسم **Environment Variables** أضف المتغيرات الموجودة في ملف `.env.example`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
4. اضغط **Deploy**، وسيعطيك Vercel رابطاً مباشراً جاهزاً لمشاركته مع أصدقائك!
