## S2. Một việc nhỏ qua ba điểm dừng

- Mức AI: AI-2 (làm cùng Claude Code; phải ghi nhật ký từng điểm dừng)
- Mức: Sáng tạo (nâng cao, tùy chọn)
- Kiến thức: mở đúng thư mục, plan mode, ba điểm dừng, commit trước khi giao việc, chế độ duyệt (Lesson 03, 04)

**Bối cảnh.** Đọc về agent thì dễ; lần đầu tự giao việc thì hay bỏ sót điểm dừng. Bạn tự chọn **một** việc nhỏ cho ứng dụng Todo (ví dụ đếm việc đã xong, tìm việc theo chữ trong tên) và giao cho Claude Code bằng tài khoản của chính bạn.

**Yêu cầu.**

- Tự đặt việc, định nghĩa và tiêu chí "xong" trước khi mở công cụ; giữ việc nhỏ, tối đa 3 lượt gửi để tốn ít lượt dùng.
- Commit `todo-app` trước khi giao; mở công cụ đúng thư mục; giao ở plan mode.
- Ở mỗi điểm dừng (kế hoạch, diff, lệnh), ghi điều bạn đọc thấy và quyết định; số test trước và sau.
- Duyệt xong thì commit. Không sửa ba tệp test cũ.

**Đầu vào.** Thư mục `todo-app` (4 test, chưa có git).

**Đầu ra.** Repo `todo-app` và `nhat_ky.md` (nằm trong repo) có các mục: Trước khi giao, Kế hoạch, Diff, Lệnh, Sau khi duyệt. Ví dụ một dòng:

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Lệnh | `npm test`, chỉ chạy test | Đồng ý; `# tests 5`, `# fail 0` |

**Cách chấm.** Theo bảng tiêu chí bài Sáng tạo; giảng viên chạy thêm bộ kiểm không công bố.
