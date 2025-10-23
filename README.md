#  Wash Shoes API (Cuci Sepatu)

##  Deskripsi Umum Proyek
Wash Shoes API adalah layanan **RESTful API** sederhana yang dibuat menggunakan **Node.js** dan **Express.js**, dengan **Supabase** sebagai basis data cloud (PostgreSQL).  
API ini digunakan untuk mencatat, memperbarui, dan mengelola daftar sepatu yang sedang dicuci di sebuah layanan laundry sepatu.

Aplikasi ini telah di-deploy ke **Vercel**, sehingga dapat diakses secara publik.



##  Tujuan dan Fitur Utama

###  Tujuan
Menyediakan API yang dapat melakukan operasi **CRUD (Create, Read, Update, Delete)** untuk data sepatu yang dicuci, lengkap dengan fitur **filter status** seperti `GET /api/items?status=Selesai`.

### ⚙️ Fitur Utama
- Tambah data sepatu baru (`POST /api/items`)
- Lihat semua data sepatu (`GET /api/items`)
- Lihat data berdasarkan status (`GET /api/items?status=Selesai`)
- Ubah status sepatu (`PUT /api/items/:id`)
- Hapus data sepatu (`DELETE /api/items/:id`)
- Terhubung langsung ke database **Supabase**



##  Struktur Data

Tabel: **`items`**

| Kolom | Tipe Data | Keterangan |
|-------|------------|------------|
| id | UUID | Primary key |
| customer_name | TEXT | Nama pelanggan |
| shoe_brand | TEXT | Merek sepatu |
| shoe_type | TEXT | Jenis sepatu (Sneakers, Boots, dll) |
| status | TEXT | Menunggu / Sedang Dicuci / Selesai / Diambil |
| price | NUMERIC(12,2) | Harga cuci sepatu |
| received_at | TIMESTAMP | Tanggal diterima |
| finished_at | TIMESTAMP | Tanggal selesai (otomatis saat status “Selesai”) |
| notes | TEXT | Catatan tambahan |
| created_at | TIMESTAMP | Tanggal data dibuat |
| updated_at | TIMESTAMP | Tanggal data diubah |



##  Contoh Request & Response
```markdown
```
### Create Item
**POST** `/api/items`

#### Request Body
```json
{
  "customer_name": "Budi",
  "shoe_brand": "Nike",
  "shoe_type": "Sneakers",
  "notes": "Noda oli di sol",
  "price": 35000
}
```

### Respon
```json
{
  "id": "uuid-otomatis",
  "customer_name": "Budi",
  "shoe_brand": "Nike",
  "shoe_type": "Sneakers",
  "status": "Menunggu",
  "price": 35000,
  "notes": "Noda oli di sol",
  "created_at": "2025-10-23T10:00:00Z"
}
```

### Read All Items
**GET** `/api/items`

### Respon
```json
  {
    "id": "uuid-otomatis",
    "customer_name": "Budi",
    "shoe_brand": "Nike",
    "shoe_type": "Sneakers",
    "status": "Menunggu",
    "price": 35000
  },
  {
    "id": "uuid-lain",
    "customer_name": "Siti",
    "shoe_brand": "Adidas",
    "shoe_type": "Running",
    "status": "Selesai",
    "price": 40000
  }
]
```
### Read Items by Status
**GET** `/api/items?status=Selesai`

### Update Item
**PUT** `/api/items/api/items/8a4b72c3-55c9-4db9-bb4d-9b7a31b2e1af`

### Request Body
```json
{
  "status": "Selesai"
}
```

### Respon
```json
{
  "id": "8a4b72c3-55c9-4db9-bb4d-9b7a31b2e1af",
  "customer_name": "Budi",
  "shoe_brand": "Nike",
  "shoe_type": "Sneakers",
  "status": "Selesai",
  "price": 35000,
  "finished_at": "2025-10-23T12:00:00Z",
  "updated_at": "2025-10-23T12:00:00Z"
}
```

### Delete Item
**DELETE** `/api/items/api/items/8a4b72c3-55c9-4db9-bb4d-9b7a31b2e1af`

### Respon
```json
{
  "message": "Item deleted"
}
```
### Link Deploy
[https://vercel.com/alfarelshadats-projects/responsi_mod_1/5FeHndT5Y86ds4x7Nu2uBgwX7B1d]

```







