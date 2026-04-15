# Veritabanı tasarımı — Pilot Ready Pro

Bu doküman, **yalnızca** `docs/` altındaki October Builder migration dosyalarıyla tanımlı şemayı açıklar. Ek tablo veya sütun burada varsayılmaz.

Kaynak dosyalar:

- `builder_table_create_livstag_pilotreadyapi_users.php`
- `builder_table_create_livstag_pilotreadyapi_exams.php`
- `builder_table_create_livstag_pilotreadyapi_attempts.php`

---

## `livstag_pilotreadyapi_users`

| Sütun | Tip (migration) | Not |
|--------|------------------|-----|
| `id` | increments, unsigned | PK |
| `email` | string, nullable | |
| `password` | string, nullable | Hash |
| `fullname` | string, nullable | |
| `phone` | string, nullable | |
| `created_at` | timestamp, nullable | |
| `updated_at` | timestamp, nullable | |
| `deleted_at` | timestamp, nullable | Soft delete |

**Not:** `username` ve `locale` sütunları yok. Giriş için e-posta kullanımı API ile uyumludur.

---

## `livstag_pilotreadyapi_exams`

| Sütun | Tip (migration) | Not |
|--------|------------------|-----|
| `id` | increments, unsigned | PK |
| `title` | string, nullable | |
| `score` | integer, nullable | Örn. geçme eşiği / maksimum puan (iş kuralı API’de) |
| `data` | text, nullable | Sınav JSON veya ham içerik |
| `created_at` | timestamp, nullable | |
| `updated_at` | timestamp, nullable | |
| `deleted_at` | timestamp, nullable | Soft delete |

---

## `livstag_pilotreadyapi_attempts`

Her sınav bitişi bir satır; **geçmiş** bu tablodan okunur. Soru bazlı ayrı tablo **yok**; doğru/yanlış özet alanlarda tutulur.

| Sütun | Tip (migration) | Not |
|--------|------------------|-----|
| `id` | increments, unsigned | PK |
| `user_id` | integer, nullable | → users |
| `exam_id` | integer, nullable | → exams |
| `correct_count` | integer, nullable | |
| `wrong_count` | integer, nullable | |
| `unanswered_count` | integer, nullable | |
| `total_questions` | integer, nullable | |
| `score` | integer, nullable | Sonuç puanı (iş kuralı: yüzde vb.) |
| `passed` | boolean, nullable | |
| `started_at` | dateTime, nullable | |
| `finished_at` | dateTime, nullable | |
| `created_at` | timestamp, nullable | |
| `updated_at` | timestamp, nullable | |
| `deleted_at` | timestamp, nullable | Soft delete |

**Önerilen indeks (uygulama tarafında):** `(user_id, finished_at)` veya `(user_id, id)` — geçmiş listesi için.

---

## API ile eşleme (özet)

| API / işlev | Kalıcı veri (bu şema) |
|-------------|------------------------|
| `POST /auth/login` | `livstag_pilotreadyapi_users` (doğrulama) |
| `PATCH /me` | `email` güncellenmez; `phone`, `fullname` |
| `POST /exams/{exam_id}/finish` | `livstag_pilotreadyapi_attempts` insert/update; sayılar ve `score` |
| `GET /me/exam-history` | `attempts` + join `exams` (`title` vb.) |
| `GET /me/exam-history/{attempt_id}` | Aynı `attempts` satırı + soru bazlı sonuçlar (`questions` JSON, backend’de tanımlıysa) |

Şifre sıfırlama token tablosu bu migration’larda **yok**; October CMS eklentisi veya ek migration ile yönetilir.

`POST .../finish` ile hesaplanan soru bazlı liste (`questions[]`), üretim API’sinde attempt kaydına JSON olarak yazılıyorsa `GET /me/exam-history/{attempt_id}` ile tekrar okunur. Bu migration setinde `questions` sütunu yoksa backend ek alan veya JSON alanı ile genişletir; sözleşme için `openapi.yaml` esas alınır.

---

## OpenAPI

Alan adları ve tipler için: `openapi.yaml`.
