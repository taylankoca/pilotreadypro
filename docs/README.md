# Pilot Ready Pro — backend dokümantasyonu

## Dosyalar

| Dosya | İçerik |
|--------|--------|
| [openapi.yaml](./openapi.yaml) | OpenAPI 3.0 — HTTP uçları ve şemalar |
| [database-design.md](./database-design.md) | Yalnızca October migration’larındaki tablolar |
| `builder_table_create_livstag_pilotreadyapi_*.php` | Kaynak şema (users, exams, attempts) |

## Şema

Üç tablo: `livstag_pilotreadyapi_users`, `livstag_pilotreadyapi_exams`, `livstag_pilotreadyapi_attempts`. Ek tablo bu klasörde tanımlı değildir.

## Özellikler (API)

- **Auth:** `login` (e-posta + şifre), `logout`, `forgot-password`, `reset-password`, `password` (ayarlar)
- **Profil:** `GET/PATCH /me` — e-posta güncellenmez; `phone`, `full_name`
- **Sınav:** `POST /exams/{exam_id}/finish` — `attempts` kaydı; yanıtta doğru/yanlış özeti
- **Geçmiş:** `GET /me/exam-history`

Swagger UI: [editor.swagger.io](https://editor.swagger.io) — `openapi.yaml` dosyasını yükleyin.
