// ===== CẤU HÌNH APP QLDA =====
// Dán mã từ Firebase và Google Cloud vào đây theo HƯỚNG DẪN (mục 2 và 3).
// Để trống thì app vẫn chạy, nhưng chỉ lưu dữ liệu trên thiết bị đang dùng (không đồng bộ).
window.APP_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  // Khung chọn tệp Google Drive (không bắt buộc)
  googleApiKey: "",     // Khóa API (API key)
  googleClientId: "",   // OAuth Client ID, dạng ...apps.googleusercontent.com
  googleAppId: ""       // Số dự án (Project number), chỉ gồm chữ số
};
