# Deploy lên GitHub

Chạy các lệnh sau trong **Git Bash** hoặc **Terminal** (sau khi cài Git):

```bash
# 1. Vào thư mục project
cd d:/Workspace/chingu

# 2. Khởi tạo git (nếu chưa có)
git init

# 3. Thêm remote
git remote add origin https://github.com/tranduskp/832026.git

# 4. Add tất cả file
git add .

# 5. Commit
git commit -m "Chúc Hà Chi 8/3 - Mini game koi pond + 3D shrine"

# 6. Push lên GitHub (main branch)
git branch -M main
git push -u origin main
```

**Nếu repo đã có sẵn và có lịch sử:**
```bash
git pull origin main --rebase
git push -u origin main
```

**Nếu cần đăng nhập:** GitHub có thể yêu cầu Personal Access Token thay vì mật khẩu.

**GitHub Pages:** Sau khi push, vào repo → Settings → Pages → chọn branch `main` và folder `/ (root)` → Save. Site sẽ có tại `https://tranduskp.github.io/832026/`
