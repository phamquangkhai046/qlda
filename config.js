// ===== CẤU HÌNH APP QLDA =====
// Mã Firebase và khung chọn Google Drive của dự án qlda-4b186.
window.APP_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDGk8wnMKtn56mJzhNL5lJIjR5ROX3OjXg",
    authDomain: "qlda-4b186.firebaseapp.com",
    projectId: "qlda-4b186",
    storageBucket: "qlda-4b186.firebasestorage.app",
    messagingSenderId: "868515505324",
    appId: "1:868515505324:web:ad11fed6e9cadab431ab09"
  },
  googleApiKey: "AIzaSyBVSr2PCkP42yxfuEYPFto8e_BdRSeFIcY",
  googleClientId: "868515505324-m6oi35s2c062e5eshhg6gfcp1c26ce5j.apps.googleusercontent.com",
  googleAppId: "868515505324",
  // Hỏi đáp Gemini (Firebase AI Logic) – xem HUONG-DAN.md.
  // appCheckKey: khóa trang (site key) reCAPTCHA, KHÔNG phải khóa bí mật. Để trống thì chưa dùng App Check.
  // appCheckProvider: "enterprise" (reCAPTCHA Enterprise, khuyến nghị) hoặc "v3" (reCAPTCHA v3).
  ai: {
    appCheckKey: "",
    appCheckProvider: "enterprise",
    models: ["gemini-3.5-flash-lite", "gemini-3.8-flash"]
  }
};
