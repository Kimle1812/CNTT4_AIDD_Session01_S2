
# NHẬT KÝ LÀM VIỆC VỚI CLAUDE CODE

## 1. Trước khi giao

- **Ứng dụng:** Todo App.
- **Nhiệm vụ:** Bổ sung chức năng đếm số công việc đã hoàn thành.
- **File dự kiến thay đổi:** `src/tasks.js`.
- **File tạo mới:** `test/completed.test.js`.
- **File nhật ký:** `nhat_ky.md`.

### Định nghĩa chức năng

Hàm `countCompleted(list)` nhận vào danh sách công việc và trả về số lượng công việc có thuộc tính `done === true`.

### Tiêu chí hoàn thành

1. Đếm đúng số công việc đã hoàn thành.
2. Không tính công việc chưa hoàn thành.
3. Danh sách rỗng trả về 0.
4. Không làm thay đổi danh sách ban đầu.
5. Hai test mới chạy thành công.
6. Không chỉnh sửa ba file test cũ.

### Trạng thái ban đầu

- Số test trước khi thực hiện: 4.
- Repository ban đầu chưa có Git.
- Đã xác định phạm vi thay đổi trước khi giao việc.

## 2. Kế hoạch

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Kế hoạch | Claude Code đề xuất bổ sung `countCompleted()` trong `src/tasks.js` và tạo 2 test mới. | Chấp nhận nếu đúng phạm vi đã giao. |
| Kế hoạch | Không cần thay đổi logic lọc, render hoặc dữ liệu công việc hiện tại. | Không mở rộng phạm vi. |
| Kế hoạch | Ba file test cũ không nằm trong phạm vi chỉnh sửa. | Giữ nguyên. |

Số test trước: 4.

## 3. Diff

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Diff | Bổ sung `countCompleted(list)` sử dụng `filter()` để đếm công việc có `done === true`. | Đồng ý. |
| Diff | Export thêm hàm `countCompleted` để các module khác sử dụng. | Đồng ý. |
| Diff | Tạo `test/completed.test.js` với 2 trường hợp kiểm thử. | Đồng ý. |
| Diff | Ba file `filters.test.js`, `render.test.js`, `tasks.test.js` không bị sửa. | Đồng ý. |

Số test trước: 4.

Số test dự kiến sau: 6.

## 4. Lệnh

Các lệnh được sử dụng để kiểm tra:

```bash
npm test
```

Nếu dự án sử dụng Node.js Test Runner trực tiếp:

```bash
node --test
```

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Lệnh | Chạy lệnh kiểm thử, chỉ thực hiện test, không chỉnh sửa mã nguồn. | Chờ kết quả và đối chiếu. |
| Lệnh | Kết quả thực tế: [điền số test đã chạy]. | [Chấp nhận nếu tất cả test thành công]. |
| Lệnh | Số test lỗi: [điền số lỗi]. | [Không duyệt nếu còn test lỗi]. |

Kết quả mong đợi:

- Tổng số test: 6.
- Test thành công: 6.
- Test thất bại: 0.

## 5. Sau khi duyệt

### Kiểm tra cuối cùng

- [ ] `src/tasks.js` có hàm `countCompleted()`.
- [ ] `test/completed.test.js` có 2 test mới.
- [ ] `test/filters.test.js` không thay đổi.
- [ ] `test/render.test.js` không thay đổi.
- [ ] `test/tasks.test.js` không thay đổi.
- [ ] Toàn bộ test chạy thành công.
- [ ] Đã kiểm tra Git diff.
- [ ] Đã commit kết quả.

### Kết quả

- Số test trước: 4.
- Số test sau: [điền kết quả thực tế].
- Số test thất bại: [điền kết quả thực tế].
- Trạng thái: [Hoàn thành / Cần sửa lỗi].

### Commit

```bash
git add src/tasks.js test/completed.test.js nhat_ky.md

git commit -m "feat: add completed task counter"
```

### Kết luận

Đã bổ sung chức năng đếm số công việc hoàn thành cho Todo App.

Quá trình thực hiện tuân thủ nguyên tắc giao việc nhỏ, xác định tiêu chí hoàn thành trước khi sử dụng AI, kiểm tra kế hoạch, đọc diff, kiểm tra lệnh và duyệt kết quả trước khi commit.

Ba file test cũ được giữ nguyên.
