# test-project3-Fe

Frontend React + Vite, tách từ thư mục `frontend/` của [Test-Project-3](https://github.com/PhamPhuck5/Test-Project-3/tree/frontend), commit `6ccfd1447211a98daedbefd77aee94bf9c204843`.

Backend tương ứng: [test-project3-BE](https://github.com/PhamPhuck5/test-project3-BE).

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

Frontend chạy ở `http://localhost:3000`. Đặt `VITE_BACKEND_URL` trong `.env` để đổi địa chỉ API, mặc định `http://localhost:3003`.

Build: `npm run build`. Thư mục xuất bản là `dist/`.

Hai dependency `jspdf` và `jspdf-autotable` trước đây nằm ở thư mục gốc của monorepo đã được đưa vào package của frontend để chức năng xuất PDF chạy độc lập.
