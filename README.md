# Assignment 2 - Route Node.js

حل الأسايمنت التاني بتاع كورس Route Node.js، ومقسم لـ 3 أجزاء:

## Part 1: Node.js Core Modules
موجود في مجلد `part1/`، كل سؤال في ملف منفصل (`q1.js` إلى `q20.js`)، وكل ملف بيشغل نفسه ويطبع النتيجة في الـ console.

### تشغيل أي سؤال
```bash
cd part1
node q1.js
```

## Part 2: Simple CRUD Operations Using HTTP
موجود في مجلد `part2/`. السيرفر بيستخدم `http` module (built-in) و `fs` module لقراءة وكتابة البيانات من ملف `users.json` مباشرة (من غير أي array بتخزن الداتا).

### تشغيل السيرفر
```bash
cd part2
node server.js
```
السيرفر هيشتغل على: `http://localhost:3000`

### الـ Endpoints

| Method | URL | الوظيفة |
|---|---|---|
| POST | `/user` | إضافة مستخدم جديد (بيتأكد إن الإيميل مش مكرر) |
| GET | `/user` | عرض كل المستخدمين |
| GET | `/user/:id` | عرض مستخدم واحد بالـ ID |
| PATCH | `/user/:id` | تعديل اسم/عمر/إيميل مستخدم |
| DELETE | `/user/:id` | حذف مستخدم بالـ ID |

### مثال Body لطلب POST
```json
{
  "name": "User 1",
  "age": 27,
  "email": "user@email.com"
}
```

## Part 3: Bonus
حل مسألة [Kth Missing Positive Number](https://leetcode.com/problems/kth-missing-positive-number/) موجود في `bonus.js` في الروت بتاع المشروع.

## المتطلبات
- Node.js (اتعمل تست عليه بإصدار v22)
- مفيش أي حزم خارجية مطلوبة (built-in modules بس)
