// Sửa giá trị trong dấu nháy, giữ nguyên dấu phẩy. Lưu file ở dạng UTF-8.
window.CFG = {
  title: "Ôn Thi Của Bé Loan", // Tên trên cùng của web
  count: 60, // Số câu mặc định, 0 để lấy tất cả
  minutes: 30, // Số phút, 0 để không giới hạn
  shuffle: true, // true là bật đảo câu, false là tắt
  effects: true, // Hiệu ứng chuyển cảnh và hoa rơi khi đạt 8 điểm
  // Đồng bộ tùy chọn. Dán apiKey và databaseURL của Firebase Web vào đây.
  // Không đưa mật khẩu, khóa quản trị hay tài khoản dịch vụ vào file.
  apiKey: "",
  databaseURL: ""
};

// Bạn có thể thêm video vào danh sách mặc định, mỗi dòng là một cặp mã và tên.
// Mã video nằm sau ?v= trong đường dẫn YouTube.
window.CFG.youtube = [
  // ["jfKfPfyJRdk","Nhạc học bài"],
];
