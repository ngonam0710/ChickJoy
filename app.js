/* =========================================================
   MCDono Vietnam — Interactive Application Logic
   ========================================================= */

const MENU_CATEGORIES = [
  { id: 'all', name: 'Tất Cả', img: 'chickenjoy.jpg' },
  { id: 'combo', name: 'Combo Bán Chạy', img: 'chickenjoy.jpg' },
  { id: 'chickenjoy', name: 'Gà Giòn Hạnh Phúc', img: 'chickenjoy.jpg' },
  { id: 'spaghetti', name: 'Mỳ Ý MCDono', img: 'spaghetti.jpg' },
  { id: 'spicy', name: 'Gà Sốt Cay Nồng', img: 'spicy-chicken.jpg' },
  { id: 'burger', name: 'Burger / Cơm', img: 'chickenjoy.jpg' },
  { id: 'sides', name: 'Phần Ăn Phụ', img: 'chickenjoy.jpg' },
  { id: 'dessert', name: 'Món Tráng Miệng', img: 'dessert.jpg' },
  { id: 'drinks', name: 'Thức Uống', img: 'dessert.jpg' },
];

const MENU_ITEMS = [
  {
    id: 'cb145',
    category: 'combo',
    name: 'Combo Tiệc Gà Giòn Sum Vầy (2-3 Người)',
    desc: '3 miếng Gà Giòn Hạnh Phúc + 1 Mỳ Ý MCDono + 1 Khoai tây chiên vừa + 2 Pepsi vừa',
    price: 145000,
    img: 'chickenjoy.jpg',
  },
  {
    id: 'cb99',
    category: 'combo',
    name: 'Combo Gà Giòn + Mỳ Ý MCDono',
    desc: '1 miếng Gà Giòn Hạnh Phúc + 1 Mỳ Ý Sốt Bò Băm + 1 Pepsi vừa',
    price: 79000,
    img: 'spaghetti.jpg',
  },
  {
    id: 'cj1',
    category: 'chickenjoy',
    name: '1 Miếng Gà Giòn Hạnh Phúc',
    desc: 'Gà rán giòn rụm bên ngoài, mọng nước bên trong, kèm sốt chấm đặc trưng MCDono.',
    price: 33000,
    img: 'chickenjoy.jpg',
  },
  {
    id: 'cj2',
    category: 'chickenjoy',
    name: '2 Miếng Gà Giòn Hạnh Phúc + Khoai + Nước',
    desc: '2 miếng Gà Giòn Hạnh Phúc, khoai tây chiên giòn và 1 ly Pepsi mát lạnh.',
    price: 89000,
    img: 'chickenjoy.jpg',
  },
  {
    id: 'sp1',
    category: 'spaghetti',
    name: 'Mỳ Ý Sốt Bò Băm MCDono',
    desc: 'Sợi mỳ dai ngon phủ sốt bò băm đậm đà, xúc xích thái lát và phô mai.',
    price: 35000,
    img: 'spaghetti.jpg',
  },
  {
    id: 'sp2',
    category: 'spaghetti',
    name: 'Mỳ Ý MCDono Lớn + 1 Gà Giòn',
    desc: 'Phần Mỳ Ý cỡ lớn kết hợp cùng 1 miếng Gà Giòn Hạnh Phúc.',
    price: 75000,
    img: 'spaghetti.jpg',
  },
  {
    id: 'sc1',
    category: 'spicy',
    name: '1 Miếng Gà Sốt Cay Nồng',
    desc: 'Gà giòn áo lớp sốt cay nồng đậm vị, kích thích mọi giác quan.',
    price: 35000,
    img: 'spicy-chicken.jpg',
  },
  {
    id: 'sc2',
    category: 'spicy',
    name: '2 Miếng Gà Sốt Cay + Cơm Trắng',
    desc: '2 miếng Gà Sốt Cay nóng hổi ăn kèm cơm trắng dẻo thơm.',
    price: 78000,
    img: 'spicy-chicken.jpg',
  },
  {
    id: 'bg1',
    category: 'burger',
    name: 'Burger Gà Giòn Tan',
    desc: 'Phi-lê ức gà chiên giòn, xà lách tươi và sốt mayonnaise béo ngậy.',
    price: 35000,
    img: 'chickenjoy.jpg',
  },
  {
    id: 'bg2',
    category: 'burger',
    name: 'Cơm Gà Giòn Hạnh Phúc',
    desc: 'Cơm trắng nóng hổi cùng 1 miếng Gà Giòn Hạnh Phúc và xà lách.',
    price: 45000,
    img: 'chickenjoy.jpg',
  },
  {
    id: 'sd1',
    category: 'sides',
    name: 'Khoai Tây Chiên Lắc Phô Mai (Lớn)',
    desc: 'Khoai tây chiên vàng giòn phủ bột phô mai thơm lừng.',
    price: 25000,
    img: 'chickenjoy.jpg',
  },
  {
    id: 'ds1',
    category: 'dessert',
    name: 'Kem Sundae Sô-cô-la',
    desc: 'Kem tươi vani mát lạnh rưới sốt sô-cô-la đậm đà.',
    price: 15000,
    img: 'dessert.jpg',
  },
  {
    id: 'ds2',
    category: 'dessert',
    name: 'Bánh Xoài Đào Giòn',
    desc: 'Vỏ bánh chiên giòn rụm ôm trọn nhân xoài đào ngọt thanh.',
    price: 18000,
    img: 'dessert.jpg',
  },
  {
    id: 'dr1',
    category: 'drinks',
    name: 'Trà Đào Hạt Chia',
    desc: 'Trà đào thanh mát kết hợp hạt chia giải nhiệt cực đã.',
    price: 22000,
    img: 'dessert.jpg',
  },
  {
    id: 'dr2',
    category: 'drinks',
    name: 'Pepsi Tươi (Lớn)',
    desc: 'Nước ngọt có ga mát lạnh sảng khoái.',
    price: 17000,
    img: 'dessert.jpg',
  },
];

const STORES_DATA = {
  'TP. Hồ Chí Minh': {
    'Quận 1': [
      { name: 'MCDono Nguyễn Thị Minh Khai', address: '194D-194E Nguyễn Thị Minh Khai, Q.1 / Q.3', hours: '08:00 - 22:00', phone: '1900-6868' },
      { name: 'MCDono Vincom Đồng Khởi', address: 'Tầng B3, 72 Lê Thánh Tôn, Bến Nghé, Q.1', hours: '09:30 - 22:00', phone: '1900-6868' },
    ],
    'Quận Phú Nhuận': [
      { name: 'MCDono Sunrise Tower', address: '188 Nguyễn Văn Trỗi, P.8, Phú Nhuận', hours: '08:00 - 22:00', phone: '1900-6868' },
      { name: 'MCDono Phan Xích Long', address: '215 Phan Xích Long, P.2, Phú Nhuận', hours: '08:00 - 22:00', phone: '1900-6868' },
    ],
    'Quận 7': [
      { name: 'MCDono Crescent Mall', address: '101 Tôn Dật Tiên, Tân Phú, Q.7', hours: '09:00 - 22:00', phone: '1900-6868' },
    ],
  },
  'Hà Nội': {
    'Quận Cầu Giấy': [
      { name: 'MCDono Trần Duy Hưng', address: '222 Trần Duy Hưng, Trung Hòa, Cầu Giấy', hours: '08:30 - 22:00', phone: '1900-6868' },
    ],
    'Quận Đống Đa': [
      { name: 'MCDono Phạm Ngọc Thạch', address: 'Tầng 5, 2 Phạm Ngọc Thạch, Đống Đa', hours: '09:30 - 22:00', phone: '1900-6868' },
    ],
  },
  'Đà Nẵng': {
    'Quận Hải Châu': [
      { name: 'MCDono Bạch Đằng', address: '112 Bạch Đằng, Hải Châu, Đà Nẵng', hours: '09:00 - 22:00', phone: '1900-6868' },
    ],
  },
  'Cần Thơ': {
    'Quận Ninh Kiều': [
      { name: 'MCDono Sense City Cần Thơ', address: 'Số 1 Đại lộ Hòa Bình, Ninh Kiều, Cần Thơ', hours: '08:30 - 22:00', phone: '1900-6868' },
    ],
  },
};

const NEWS_DATA = [
  {
    title: 'MCDONO CÔNG BỐ CHƯƠNG TRÌNH NHƯỢNG QUYỀN THƯƠNG HIỆU',
    img: 'chickenjoy.jpg',
    excerpt: 'Chính thức mở rộng cơ hội hợp tác nhượng quyền MCDono tại thị trường Việt Nam với mô hình vận hành chuẩn quốc tế.',
    full: 'MCDono Việt Nam chính thức công bố chương trình nhượng quyền thương hiệu toàn diện, mang đến cơ hội đồng hành cùng chuỗi nhà hàng gà rán được yêu thích với hệ thống chuỗi cung ứng đạt chuẩn FSSC 22000.',
  },
  {
    title: 'Bếp trung tâm MCDono đạt chứng nhận an toàn thực phẩm FSSC 22000',
    img: 'spicy-chicken.jpg',
    excerpt: 'Nhà máy chế biến hiện đại tại Long An vinh dự đạt chứng nhận an toàn thực phẩm quốc tế FSSC 22000.',
    full: 'Với dây chuyền sản xuất khép kín và quy trình kiểm soát chất lượng nghiêm ngặt, bếp trung tâm MCDono đảm bảo từng miếng Gà Giòn Hạnh Phúc và Mỳ Ý luôn tươi ngon, an toàn.',
  },
  {
    title: 'Hành trình lan tỏa niềm vui ẩm thực đến 180 cửa hàng toàn quốc',
    img: 'spaghetti.jpg',
    excerpt: 'Không ngừng đổi mới thực đơn phù hợp khẩu vị gia đình Việt với cam kết phục vụ tận tâm.',
    full: 'Từ cửa hàng đầu tiên đến mạng lưới phủ khắp các tỉnh thành, MCDono luôn đặt trải nghiệm gia đình Việt làm trọng tâm phát triển.',
  },
  {
    title: 'Ra mắt bộ đôi Burger Gà Giòn Tan & Trà Đào Hạt Chia mới',
    img: 'dessert.jpg',
    excerpt: 'Sự kết hợp hoàn hảo giữa lớp gà giòn rụm và thức uống thanh mát cho mùa lễ hội năm nay.',
    full: 'Từ tuần này, thực khách có thể thưởng thức bộ đôi Burger Gà Giòn Tan cùng Trà Đào Hạt Chia tại tất cả cửa hàng MCDono trên toàn quốc.',
  },
];

const SERVICE_DETAILS = {
  pickup: {
    title: 'Đặt Trước & Lấy Tại Cửa Hàng',
    body: 'Đặt món trực tuyến nhanh chóng và nhận ngay tại quầy ưu tiên ở cửa hàng MCDono gần bạn nhất mà không cần chờ đợi.',
  },
  party: {
    title: 'Đặt Tiệc Sinh Nhật Trọn Gói',
    body: 'Không gian rực rỡ sắc màu, hoạt náo viên vui nhộn, quà tặng độc quyền từ chú Gà MCDono và thực đơn combo tiết kiệm cho các bé.',
  },
  kidclub: {
    title: 'MCDono Kids Club',
    body: 'Tham gia câu lạc bộ dành riêng cho các bạn nhỏ để nhận thẻ thành viên, ưu đãi sinh nhật và vé tham gia các hoạt động cuối tuần.',
  },
  bigorder: {
    title: 'Đặt Đơn Hàng Lớn / Sự Kiện',
    body: 'Hỗ trợ xuất hóa đơn VAT, giao hàng đúng giờ và chiết khấu hấp dẫn cho tiệc công ty, trường học, hội nghị từ 20 phần ăn trở lên.',
  },
};

const VOUCHERS = {
  MCDONO20: { label: 'Giảm 20.000đ', type: 'fixed', value: 20000 },
  FREESHIP: { label: 'Miễn phí giao hàng', type: 'shipping', value: 15000 },
  GIONRUM15: { label: 'Giảm 15% tổng món', type: 'percent', value: 0.15 },
};

const I18N = {
  vi: {
    register: 'ĐĂNG KÝ',
    login: 'ĐĂNG NHẬP',
    nav_home: 'TRANG CHỦ',
    nav_about: 'VỀ MCDONO',
    nav_menu: 'THỰC ĐƠN',
    nav_promo: 'KHUYẾN MÃI',
    nav_service: 'DỊCH VỤ',
    nav_news: 'TIN TỨC',
    nav_stores: 'CỬA HÀNG',
    nav_contact: 'LIÊN HỆ',
    nav_careers: 'TUYỂN DỤNG',
    delivery_tab: 'GIAO HÀNG TẬN NƠI',
    pickup_tab: 'ĐẶT ĐẾN LẤY',
    today_desc: 'Thực đơn MCDono đa dạng và hấp dẫn, mang đến thật nhiều lựa chọn ngon miệng cho bạn, gia đình và bạn bè.',
    service_title: 'DỊCH VỤ',
    service_sub: 'TẬN HƯỞNG NHỮNG KHOẢNH KHẮC TRỌN VẸN CÙNG MCDONO',
    store_title: 'TÌM CỬA HÀNG',
    search_btn: 'TÌM KIẾM',
    news_title: 'TIN TỨC',
  },
  en: {
    register: 'SIGN UP',
    login: 'LOG IN',
    nav_home: 'HOME',
    nav_about: 'ABOUT MCDONO',
    nav_menu: 'MENU',
    nav_promo: 'PROMOTIONS',
    nav_service: 'SERVICES',
    nav_news: 'NEWS',
    nav_stores: 'STORES',
    nav_contact: 'CONTACT',
    nav_careers: 'CAREERS',
    delivery_tab: 'DELIVERY',
    pickup_tab: 'PICK UP',
    today_desc: 'MCDono offers a wide variety of crispy chicken and delicious meals for you, your family, and friends.',
    service_title: 'SERVICES',
    service_sub: 'ENJOY JOYFUL MOMENTS TOGETHER WITH MCDONO',
    store_title: 'STORE LOCATOR',
    search_btn: 'SEARCH',
    news_title: 'LATEST NEWS',
  },
};

const STORAGE_KEYS = {
  USERS: 'mcdono_users_v1',
  SESSION: 'mcdono_session_v1',
  ORDERS: 'mcdono_orders_v1',
};

const state = {
  slideIndex: 0,
  orderMode: 'delivery',
  activeCategory: 'all',
  cart: [],
  lang: 'vi',
  currentUser: null,
  pendingCheckoutAfterAuth: false,
  selectedVoucher: null,
  selectedPayment: 'cod',
  deliveryAddress: '',
};

const formatVND = (amount) => `${Math.max(0, Math.round(amount)).toLocaleString('vi-VN')}đ`;

async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Lỗi máy chủ');
  return data;
}

async function syncMenuFromServer() {
  try {
    const serverMenu = await apiRequest('/api/menu');
    if (Array.isArray(serverMenu) && serverMenu.length > 0) {
      MENU_ITEMS.splice(0, MENU_ITEMS.length, ...serverMenu);
    }
  } catch (_) {
    // Fallback to static MENU_ITEMS when hosted statically (e.g. GitHub Pages)
  }
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
}

/* =========================================================
   AUTH & LOCAL STORAGE HELPERS
   ========================================================= */
function getUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  const seeded = [
    {
      id: 'u_demo',
      name: 'Khách Hàng Thân Thiết',
      contact: '0901234567',
      password: '123456',
      address: '188 Nguyễn Văn Trỗi, Phú Nhuận, TP.HCM',
    },
  ];
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(seeded));
  return seeded;
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    state.currentUser = raw ? JSON.parse(raw) : null;
  } catch (_) {
    state.currentUser = null;
  }
  renderAuthHeader();
}

function setSession(user) {
  state.currentUser = user;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
  renderAuthHeader();
}

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
  } catch (_) {
    return [];
  }
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function renderAuthHeader() {
  const accountLinks = document.getElementById('accountLinks');
  const mobileAuth = document.getElementById('mobileDrawerAuth');

  if (state.currentUser) {
    accountLinks.innerHTML = `
      <button type="button" class="user-pill-btn" id="openOrderHistoryBtn" title="Xem đơn hàng đã đặt">
        <span>👋 ${state.currentUser.name}</span>
        <span>(📦 Đơn hàng)</span>
      </button>
      <button type="button" class="auth-link" id="logoutBtn">ĐĂNG XUẤT</button>
    `;
    mobileAuth.innerHTML = `
      <button type="button" class="btn btn-yellow" id="mobileHistoryBtn">📦 ĐƠN HÀNG</button>
      <button type="button" class="btn btn-outline-light" id="mobileLogoutBtn">ĐĂNG XUẤT</button>
    `;

    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('openOrderHistoryBtn').addEventListener('click', openOrderHistoryModal);
    document.getElementById('mobileLogoutBtn').addEventListener('click', handleLogout);
    document.getElementById('mobileHistoryBtn').addEventListener('click', () => {
      document.getElementById('mobileDrawer').classList.remove('open');
      openOrderHistoryModal();
    });
  } else {
    accountLinks.innerHTML = `
      <span class="customer-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
        </svg>
      </span>
      <button type="button" class="auth-link" data-auth="register" data-i18n="register">${I18N[state.lang].register}</button>
      <span class="auth-sep">/</span>
      <button type="button" class="auth-link" data-auth="login" data-i18n="login">${I18N[state.lang].login}</button>
    `;
    mobileAuth.innerHTML = `
      <button type="button" class="btn btn-red auth-link" data-auth="login">ĐĂNG NHẬP</button>
      <button type="button" class="btn btn-yellow auth-link" data-auth="register">ĐĂNG KÝ</button>
    `;
  }
}

function handleLogout() {
  setSession(null);
  showToast('Bạn đã đăng xuất khỏi MCDono.');
}

function openAuthModal(mode = 'login', noticeText = '') {
  const isLogin = mode === 'login';
  const noticeHtml = noticeText
    ? `<div class="form-error" style="background:#fff4e5;color:#8a4b00;border-color:#ffd599;margin-bottom:12px;">${noticeText}</div>`
    : '';

  openInfoModal(
    isLogin ? 'ĐĂNG NHẬP MCDONO' : 'ĐĂNG KÝ THÀNH VIÊN MCDONO',
    `
      ${noticeHtml}
      <form class="jb-form" id="authRealForm">
        <div id="authFormError" class="form-error" hidden></div>
        ${
          !isLogin
            ? `
          <div>
            <label>Họ và tên *</label>
            <input type="text" id="authName" required placeholder="VD: Nguyễn Minh Anh" />
          </div>
          <div>
            <label>Địa chỉ giao hàng mặc định</label>
            <input type="text" id="authAddress" placeholder="Số nhà, đường, quận/huyện..." />
          </div>
        `
            : ''
        }
        <div>
          <label>Số điện thoại hoặc Email *</label>
          <input type="text" id="authContact" required placeholder="VD: 0901234567" />
        </div>
        <div>
          <label>Mật khẩu * (tối thiểu 6 ký tự)</label>
          <input type="password" id="authPassword" required minlength="6" placeholder="••••••••" />
        </div>
        ${
          !isLogin
            ? `
          <div>
            <label>Xác nhận mật khẩu *</label>
            <input type="password" id="authPasswordConfirm" required minlength="6" placeholder="Nhập lại mật khẩu" />
          </div>
        `
            : ''
        }
        <button type="submit" class="btn btn-red">${isLogin ? 'ĐĂNG NHẬP' : 'TẠO TÀI KHOẢN'}</button>
        ${
          isLogin
            ? `<button type="button" class="btn btn-yellow btn-sm" id="demoLoginBtn">⚡ Dùng nhanh tài khoản mẫu (0901234567 / 123456)</button>`
            : ''
        }
      </form>
      <p class="auth-switch-text">
        ${
          isLogin
            ? 'Chưa có tài khoản? <button type="button" id="switchToRegister">Đăng ký ngay</button>'
            : 'Đã có tài khoản? <button type="button" id="switchToLogin">Đăng nhập</button>'
        }
      </p>
    `
  );

  const errEl = document.getElementById('authFormError');
  const showErr = (msg) => {
    errEl.textContent = msg;
    errEl.hidden = false;
  };

  if (isLogin) {
    document.getElementById('switchToRegister').addEventListener('click', () => openAuthModal('register', noticeText));
    document.getElementById('demoLoginBtn').addEventListener('click', () => {
      document.getElementById('authContact').value = '0901234567';
      document.getElementById('authPassword').value = '123456';
    });
  } else {
    document.getElementById('switchToLogin').addEventListener('click', () => openAuthModal('login', noticeText));
  }

  document.getElementById('authRealForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const contact = document.getElementById('authContact').value.trim();
    const password = document.getElementById('authPassword').value;

    if (isLogin) {
      let loggedUser = null;
      try {
        loggedUser = await apiRequest('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ contact, password }),
        });
      } catch (err) {
        const users = getUsers();
        const found = users.find((u) => u.contact.toLowerCase() === contact.toLowerCase() && u.password === password);
        if (!found) {
          showErr(err.message || 'Số điện thoại/Email hoặc mật khẩu không chính xác!');
          return;
        }
        loggedUser = { id: found.id, name: found.name, contact: found.contact, address: found.address || '' };
      }
      setSession(loggedUser);
      document.getElementById('infoModal').hidden = true;
      showToast(`Chào mừng ${loggedUser.name} quay trở lại MCDono!`);
      if (state.pendingCheckoutAfterAuth) {
        state.pendingCheckoutAfterAuth = false;
        openCreativeCheckoutModal();
      }
    } else {
      const name = document.getElementById('authName').value.trim();
      const address = document.getElementById('authAddress').value.trim();
      const confirm = document.getElementById('authPasswordConfirm').value;

      if (password !== confirm) {
        showErr('Mật khẩu xác nhận không khớp!');
        return;
      }

      let createdUser = null;
      try {
        createdUser = await apiRequest('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, contact, password, address }),
        });
      } catch (err) {
        if (err.message && err.message.includes('đã được đăng ký')) {
          showErr(err.message);
          return;
        }
        const users = getUsers();
        if (users.some((u) => u.contact.toLowerCase() === contact.toLowerCase())) {
          showErr('Số điện thoại hoặc Email này đã được đăng ký!');
          return;
        }
        createdUser = { id: `u_${Date.now()}`, name, contact, password, address };
        users.push(createdUser);
        saveUsers(users);
      }

      setSession({ id: createdUser.id, name: createdUser.name, contact: createdUser.contact, address: createdUser.address || '' });
      document.getElementById('infoModal').hidden = true;
      showToast(`Đăng ký thành công! Xin chào ${createdUser.name}!`);
      if (state.pendingCheckoutAfterAuth) {
        state.pendingCheckoutAfterAuth = false;
        openCreativeCheckoutModal();
      }
    }
  });
}

/* =========================================================
   CREATIVE CHECKOUT & LIVE ORDER TRACKING
   ========================================================= */
function computeTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const baseShipping = state.cart.length > 0 && state.orderMode === 'delivery' ? 15000 : 0;
  let discount = 0;
  let shipping = baseShipping;

  if (state.selectedVoucher && VOUCHERS[state.selectedVoucher]) {
    const v = VOUCHERS[state.selectedVoucher];
    if (v.type === 'fixed') discount = Math.min(subtotal, v.value);
    if (v.type === 'percent') discount = Math.round(subtotal * v.value);
    if (v.type === 'shipping') shipping = 0;
  }

  return {
    subtotal,
    shipping,
    discount,
    grandTotal: Math.max(0, subtotal - discount + shipping),
  };
}

function buildQrSvg(seedText) {
  const size = 13;
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  const cells = [];
  const isFinder = (r, c) =>
    (r < 4 && c < 4) || (r < 4 && c >= size - 4) || (r >= size - 4 && c < 4);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r < 4 ? r : r - (size - 4);
        const lc = c < 4 ? c : c - (size - 4);
        dark = lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr >= 1 && lr <= 2 && lc >= 1 && lc <= 2);
      } else {
        hash = (hash * 1664525 + 1013904223) >>> 0;
        dark = (hash & 1) === 1;
      }
      if (dark) {
        cells.push(`<rect x="${c * 8}" y="${r * 8}" width="8" height="8" fill="#1a1a1a" />`);
      }
    }
  }
  return `
    <svg viewBox="0 0 ${size * 8} ${size * 8}" width="112" height="112" aria-label="Mã QR thanh toán">
      <rect width="${size * 8}" height="${size * 8}" fill="#ffffff" />
      ${cells.join('')}
    </svg>
    <small>VIETQR • MCDONO</small>
  `;
}

function openCreativeCheckoutModal() {
  state.selectedVoucher = null;
  state.selectedPayment = 'cod';

  const qrRefCode = `MCDONO ${Math.floor(100000 + Math.random() * 900000)}`;
  const defaultAddr = state.deliveryAddress || state.currentUser?.address || '';
  const renderTotals = () => {
    const { subtotal, shipping, discount, grandTotal } = computeTotals();
    document.getElementById('ckSubtotal').textContent = formatVND(subtotal);
    document.getElementById('ckShipping').textContent = formatVND(shipping);
    document.getElementById('ckDiscount').textContent = `-${formatVND(discount)}`;
    document.getElementById('ckGrandTotal').textContent = formatVND(grandTotal);
    const qrAmt = document.getElementById('qrAmountText');
    if (qrAmt) qrAmt.textContent = formatVND(grandTotal);
  };

  openInfoModal(
    'XÁC NHẬN & THANH TOÁN ĐƠN HÀNG',
    `
      <form class="jb-form" id="creativeCheckoutForm">
        <div class="checkout-grid">
          <div class="checkout-box">
            <h3>📍 Thông tin nhận hàng</h3>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div>
                <label>Người nhận</label>
                <input type="text" id="ckName" required value="${state.currentUser.name}" />
              </div>
              <div>
                <label>Số điện thoại liên hệ</label>
                <input type="text" id="ckPhone" required value="${state.currentUser.contact}" />
              </div>
              <div>
                <label>${state.orderMode === 'delivery' ? 'Địa chỉ giao hàng *' : 'Cửa hàng đến lấy *'}</label>
                <input type="text" id="ckAddress" required value="${defaultAddr}" placeholder="${state.orderMode === 'delivery' ? 'Số nhà, tên đường, phường, quận...' : 'VD: MCDono Sunrise Tower'}" />
              </div>
              <div>
                <label>Ghi chú cho bếp / shipper</label>
                <input type="text" id="ckNote" placeholder="VD: Lấy nhiều tương ớt, không đá..." />
              </div>
            </div>

            <h3 style="margin-top:16px;">💳 Phương thức thanh toán</h3>
            <div class="payment-options" id="paymentOptions">
              <button type="button" class="payment-option active" data-pay="cod">💵 Tiền mặt (COD)</button>
              <button type="button" class="payment-option" data-pay="vietqr">📱 Quét mã QR (VietQR)</button>
              <button type="button" class="payment-option" data-pay="momo">🟣 Ví MoMo QR</button>
              <button type="button" class="payment-option" data-pay="card">💳 Thẻ ngân hàng</button>
            </div>

            <div class="qr-payment-box" id="qrPaymentBox" hidden>
              <div class="qr-code-frame" id="qrCodeFrame"></div>
              <div class="qr-info">
                <div>Ngân hàng: <strong>MB Bank (VietQR)</strong></div>
                <div>Chủ TK: <strong>MCDONO VIET NAM</strong></div>
                <div>Số TK: <strong>1900 6868 8888</strong></div>
                <div>Số tiền: <strong id="qrAmountText" style="color:#e31837;">0đ</strong></div>
                <div>Nội dung CK: <strong id="qrNoteText">MCDONO</strong></div>
                <button type="button" class="qr-copy-btn" id="copyQrNoteBtn">📋 Sao chép nội dung CK</button>
              </div>
            </div>
          </div>

          <div class="checkout-box">
            <h3>🍗 Món bạn đã chọn (${state.cart.reduce((s, i) => s + i.qty, 0)})</h3>
            <div style="max-height:170px;overflow-y:auto;margin-bottom:12px;display:flex;flex-direction:column;gap:8px;">
              ${state.cart
                .map(
                  (i) => `
                <div style="display:flex;justify-content:space-between;font-size:0.86rem;border-bottom:1px dashed #eee;padding-bottom:6px;">
                  <span><strong>${i.qty}x</strong> ${i.name}</span>
                  <strong>${formatVND(i.price * i.qty)}</strong>
                </div>
              `
                )
                .join('')}
            </div>

            <h3>🎁 Mã ưu đãi MCDono</h3>
            <div class="voucher-row">
              <input type="text" id="voucherInput" placeholder="Nhập mã (VD: MCDONO20)" />
              <button type="button" class="btn btn-yellow btn-sm" id="applyVoucherBtn">Áp dụng</button>
            </div>
            <div class="voucher-chips">
              <button type="button" class="voucher-chip" data-code="MCDONO20">MCDONO20 (-20K)</button>
              <button type="button" class="voucher-chip" data-code="FREESHIP">FREESHIP</button>
              <button type="button" class="voucher-chip" data-code="GIONRUM15">GIONRUM15 (-15%)</button>
            </div>

            <div style="margin-top:16px;display:flex;flex-direction:column;gap:6px;border-top:1px solid #e5e5e5;padding-top:12px;">
              <div class="cart-summary-row"><span>Tạm tính:</span><strong id="ckSubtotal">0đ</strong></div>
              <div class="cart-summary-row"><span>Phí giao hàng:</span><strong id="ckShipping">0đ</strong></div>
              <div class="cart-summary-row" style="color:#2ecc71;"><span>Ưu đãi voucher:</span><strong id="ckDiscount">-0đ</strong></div>
              <div class="cart-summary-row total-row"><span>Thanh toán:</span><strong id="ckGrandTotal">0đ</strong></div>
            </div>

            <button type="submit" class="btn btn-red btn-block" style="margin-top:14px;">XÁC NHẬN ĐẶT HÀNG</button>
          </div>
        </div>
      </form>
    `,
    true
  );

  renderTotals();

  const qrBox = document.getElementById('qrPaymentBox');
  document.getElementById('qrCodeFrame').innerHTML = buildQrSvg(qrRefCode);
  document.getElementById('qrNoteText').textContent = qrRefCode;

  document.getElementById('copyQrNoteBtn').addEventListener('click', () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(qrRefCode).catch(() => {});
    }
    showToast(`Đã sao chép nội dung chuyển khoản: ${qrRefCode}`);
  });

  document.getElementById('paymentOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('.payment-option');
    if (!btn) return;
    state.selectedPayment = btn.dataset.pay;
    document.querySelectorAll('.payment-option').forEach((el) => el.classList.toggle('active', el === btn));
    const showQr = state.selectedPayment === 'vietqr' || state.selectedPayment === 'momo';
    qrBox.hidden = !showQr;
  });

  const applyCode = (code) => {
    const normalized = code.trim().toUpperCase();
    if (!VOUCHERS[normalized]) {
      showToast('Mã ưu đãi không hợp lệ!');
      return;
    }
    state.selectedVoucher = normalized;
    document.getElementById('voucherInput').value = normalized;
    renderTotals();
    showToast(`Đã áp dụng mã ${normalized}: ${VOUCHERS[normalized].label}!`);
  };

  document.getElementById('applyVoucherBtn').addEventListener('click', () => {
    applyCode(document.getElementById('voucherInput').value);
  });

  document.querySelectorAll('.voucher-chip').forEach((chip) => {
    chip.addEventListener('click', () => applyCode(chip.dataset.code));
  });

  document.getElementById('creativeCheckoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const totals = computeTotals();
    const order = {
      code: `CJ${Math.floor(100000 + Math.random() * 900000)}`,
      userId: state.currentUser.id,
      customerName: document.getElementById('ckName').value.trim(),
      phone: document.getElementById('ckPhone').value.trim(),
      address: document.getElementById('ckAddress').value.trim(),
      note: document.getElementById('ckNote').value.trim(),
      mode: state.orderMode,
      payment: state.selectedPayment,
      voucher: state.selectedVoucher,
      items: state.cart.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total: totals.grandTotal,
      createdAt: new Date().toLocaleString('vi-VN'),
    };

    try {
      await apiRequest('/api/orders', { method: 'POST', body: JSON.stringify(order) });
    } catch (_) {}
    saveOrder(order);
    state.cart = [];
    updateCartUI();
    openLiveOrderTracker(order);
  });
}

function openLiveOrderTracker(order) {
  openInfoModal(
    `THEO DÕI ĐƠN HÀNG #${order.code}`,
    `
      <div style="text-align:center;">
        <p style="margin:0;color:#666;">Dự kiến giao: <strong style="color:#e31837;">20 - 25 phút</strong></p>
        <p style="margin:4px 0 0;font-size:0.9rem;">Tổng thanh toán: <strong>${formatVND(order.total)}</strong> • ${order.address}</p>
      </div>

      <div class="tracker-steps" id="trackerSteps">
        <div class="tracker-step done" data-step="0">
          <span class="tracker-icon">📝</span>
          <div><strong>Đã tiếp nhận đơn hàng</strong><div style="font-size:0.82rem;color:#666;">Hệ thống MCDono đã xác nhận đơn của bạn</div></div>
        </div>
        <div class="tracker-step active" data-step="1">
          <span class="tracker-icon">🍗</span>
          <div><strong>Bếp đang chiên gà nóng hổi</strong><div style="font-size:0.82rem;color:#666;">Đầu bếp đang chuẩn bị phần ăn giòn rụm</div></div>
        </div>
        <div class="tracker-step" data-step="2">
          <span class="tracker-icon">🛵</span>
          <div><strong>Shipper đang trên đường giao</strong><div style="font-size:0.82rem;color:#666;">Tài xế MCDono đang di chuyển đến bạn</div></div>
        </div>
        <div class="tracker-step" data-step="3">
          <span class="tracker-icon">🎉</span>
          <div><strong>Giao hàng thành công</strong><div style="font-size:0.82rem;color:#666;">Chúc bạn ngon miệng cùng MCDono!</div></div>
        </div>
      </div>

      <div style="display:flex;gap:10px;justify-content:center;">
        <button type="button" class="btn btn-yellow btn-sm" id="viewMyOrdersAfterBtn">📦 Xem lịch sử đơn</button>
        <button type="button" class="btn btn-red btn-sm" data-close="infoModal">Đóng</button>
      </div>
    `
  );

  document.getElementById('viewMyOrdersAfterBtn').addEventListener('click', openOrderHistoryModal);

  let current = 1;
  const interval = setInterval(() => {
    const stepsWrap = document.getElementById('trackerSteps');
    if (!stepsWrap || document.getElementById('infoModal').hidden) {
      clearInterval(interval);
      return;
    }
    const stepEls = stepsWrap.querySelectorAll('.tracker-step');
    if (current < stepEls.length) {
      stepEls[current].classList.remove('active');
      stepEls[current].classList.add('done');
      current += 1;
      if (current < stepEls.length) {
        stepEls[current].classList.add('active');
      } else {
        showToast(`Đơn hàng #${order.code} đã giao thành công! Chúc ngon miệng!`);
        clearInterval(interval);
      }
    }
  }, 2400);
}

async function openOrderHistoryModal() {
  if (!state.currentUser) {
    openAuthModal('login');
    return;
  }
  let orders = [];
  try {
    orders = await apiRequest(`/api/orders?user_id=${encodeURIComponent(state.currentUser.id)}`);
  } catch (_) {
    orders = getOrders().filter((o) => o.userId === state.currentUser.id);
  }
  const statusMap = {
    pending: 'Chờ xác nhận',
    preparing: 'Đang chế biến',
    delivering: 'Đang giao',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy',
  };
  const body =
    orders.length === 0
      ? '<p style="text-align:center;color:#666;padding:24px 0;">Bạn chưa có đơn hàng nào. Hãy đặt thử món gà giòn ngay nhé!</p>'
      : orders
          .map(
            (o) => `
          <div class="order-history-card">
            <div class="order-history-head">
              <span>#${o.code} ${o.status ? `(${statusMap[o.status] || o.status})` : ''}</span>
              <span>${formatVND(o.total)}</span>
            </div>
            <div style="font-size:0.82rem;color:#666;margin-bottom:6px;">🕒 ${o.created_at || o.createdAt} • 📍 ${o.address}</div>
            <div style="font-size:0.86rem;">
              ${(o.items || []).map((i) => `${i.qty}x ${i.name}`).join(', ')}
            </div>
          </div>
        `
          )
          .join('');

  openInfoModal(`LỊCH SỬ ĐƠN HÀNG (${orders.length})`, body);
}

/* =========================================================
   MEGA MENU & NEWS RENDERING
   ========================================================= */
function renderMegaMenu() {
  const megaGrid = document.getElementById('megaGrid');
  megaGrid.innerHTML = MENU_CATEGORIES.filter((c) => c.id !== 'all')
    .map(
      (cat) => `
      <button type="button" class="mega-cat-btn open-order-btn" data-category="${cat.id}">
        <img src="${cat.img}" alt="${cat.name}" />
        <span>${cat.name}</span>
      </button>
    `
    )
    .join('');
}

function renderNews() {
  const newsGrid = document.getElementById('newsGrid');
  newsGrid.innerHTML = NEWS_DATA.map(
    (item, idx) => `
    <article class="news-card" data-news-idx="${idx}">
      <img class="news-thumb" src="${item.img}" alt="${item.title}" />
      <h3>${item.title}</h3>
      <p>${item.excerpt}</p>
    </article>
  `
  ).join('');
}

/* =========================================================
   HERO CAROUSEL
   ========================================================= */
function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const slides = track.querySelectorAll('.hero-slide');
  const dotsWrap = document.getElementById('carouselDots');
  let timer = null;

  dotsWrap.innerHTML = Array.from(slides)
    .map((_, idx) => `<button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`)
    .join('');

  function goToSlide(idx) {
    state.slideIndex = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${state.slideIndex * 100}%)`;
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === state.slideIndex);
    });
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => goToSlide(state.slideIndex + 1), 5000);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  document.getElementById('prevSlide').addEventListener('click', () => {
    goToSlide(state.slideIndex - 1);
    startAuto();
  });

  document.getElementById('nextSlide').addEventListener('click', () => {
    goToSlide(state.slideIndex + 1);
    startAuto();
  });

  dotsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.carousel-dot');
    if (!btn) return;
    goToSlide(Number(btn.dataset.slide));
    startAuto();
  });

  const hero = document.getElementById('heroCarousel');
  hero.addEventListener('mouseenter', stopAuto);
  hero.addEventListener('mouseleave', startAuto);

  startAuto();
}

/* =========================================================
   DELIVERY SWITCHER & STORE LOCATOR
   ========================================================= */
function initDeliveryAndLocator() {
  const tabDelivery = document.getElementById('tabDelivery');
  const tabPickup = document.getElementById('tabPickup');
  const addrInput = document.getElementById('deliveryAddressInput');

  function setMode(mode) {
    state.orderMode = mode;
    tabDelivery.classList.toggle('active', mode === 'delivery');
    tabPickup.classList.toggle('active', mode === 'pickup');
    addrInput.placeholder =
      mode === 'delivery'
        ? 'Nhập địa chỉ giao hàng'
        : 'Nhập tên quận/đường để chọn cửa hàng đến lấy';
    document.getElementById('cartModeBanner').innerHTML =
      mode === 'delivery'
        ? 'Hình thức: <strong>Giao hàng tận nơi</strong>'
        : 'Hình thức: <strong>Đặt đến lấy tại cửa hàng</strong>';
    updateCartUI();
  }

  tabDelivery.addEventListener('click', () => setMode('delivery'));
  tabPickup.addEventListener('click', () => setMode('pickup'));

  document.getElementById('deliverySearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = addrInput.value.trim();
    if (!val) {
      showToast('Vui lòng nhập địa chỉ hoặc khu vực của bạn!');
      addrInput.focus();
      return;
    }
    state.deliveryAddress = val;
    showToast(`Đã xác nhận khu vực "${val}" — Sẵn sàng đặt món!`);
    openMenuModal('all');
  });

  // Store Locator Dropdowns
  const provinceSelect = document.getElementById('provinceSelect');
  const districtSelect = document.getElementById('districtSelect');
  const resultsEl = document.getElementById('locatorResults');

  Object.keys(STORES_DATA).forEach((prov) => {
    const opt = document.createElement('option');
    opt.value = prov;
    opt.textContent = prov;
    provinceSelect.appendChild(opt);
  });

  provinceSelect.addEventListener('change', () => {
    const prov = provinceSelect.value;
    districtSelect.innerHTML = '<option value="">Chọn quận huyện</option>';
    if (!prov) {
      districtSelect.disabled = true;
      return;
    }
    districtSelect.disabled = false;
    Object.keys(STORES_DATA[prov]).forEach((dist) => {
      const opt = document.createElement('option');
      opt.value = dist;
      opt.textContent = dist;
      districtSelect.appendChild(opt);
    });
  });

  document.getElementById('locatorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const prov = provinceSelect.value;
    const dist = districtSelect.value;
    if (!prov) {
      showToast('Vui lòng chọn Tỉnh/Thành phố để tìm cửa hàng.');
      return;
    }

    let stores = [];
    if (dist && STORES_DATA[prov][dist]) {
      stores = STORES_DATA[prov][dist];
    } else {
      Object.values(STORES_DATA[prov]).forEach((arr) => stores.push(...arr));
    }

    resultsEl.hidden = false;
    resultsEl.innerHTML = `
      <div class="locator-results-grid">
        ${stores
          .map(
            (s) => `
          <div class="store-card">
            <h4>${s.name}</h4>
            <p>📍 ${s.address}</p>
            <p>🕒 ${s.hours} &nbsp;|&nbsp; 📞 ${s.phone}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  });
}

/* =========================================================
   INTERACTIVE MENU MODAL & CART DRAWER
   ========================================================= */
function openMenuModal(categoryId = 'all') {
  state.activeCategory = categoryId;
  renderMenuTabs();
  renderMenuItems();
  document.getElementById('menuModal').hidden = false;
}

function renderMenuTabs() {
  const tabsWrap = document.getElementById('menuCategoryTabs');
  tabsWrap.innerHTML = MENU_CATEGORIES.map(
    (cat) => `
    <button type="button" class="menu-cat-tab ${cat.id === state.activeCategory ? 'active' : ''}" data-cat="${cat.id}">
      ${cat.name}
    </button>
  `
  ).join('');
}

function renderMenuItems() {
  const grid = document.getElementById('menuItemsGrid');
  const items =
    state.activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.activeCategory);

  grid.innerHTML = items
    .map(
      (item) => `
    <article class="food-card">
      <img src="${item.img}" alt="${item.name}" />
      <div class="food-card-body">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="food-card-foot">
          <span class="food-price">${formatVND(item.price)}</span>
          <button type="button" class="btn btn-red btn-sm add-to-cart-btn" data-id="${item.id}">+ Thêm</button>
        </div>
      </div>
    </article>
  `
    )
    .join('');
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;
  const existing = state.cart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  showToast(`Đã thêm "${item.name}" vào giỏ hàng!`);
}

function updateCartQty(itemId, delta) {
  const entry = state.cart.find((c) => c.id === itemId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== itemId);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = totalCount > 0 && state.orderMode === 'delivery' ? 15000 : 0;
  const grandTotal = subtotal + shipping;

  document.getElementById('cartBadge').textContent = totalCount;
  document.getElementById('modalCartCount').textContent = totalCount;
  document.getElementById('floatingCartCount').textContent = totalCount;
  document.getElementById('floatingCartTotal').textContent = formatVND(grandTotal);
  document.getElementById('floatingCartPill').hidden = totalCount === 0;

  document.getElementById('cartSubtotal').textContent = formatVND(subtotal);
  document.getElementById('cartShipping').textContent = formatVND(shipping);
  document.getElementById('cartGrandTotal').textContent = formatVND(grandTotal);

  const list = document.getElementById('cartItemsList');
  if (state.cart.length === 0) {
    list.innerHTML = `<p style="text-align:center;color:#777;margin-top:32px;">Giỏ hàng của bạn đang trống. Hãy chọn vài món ngon nhé!</p>`;
    return;
  }

  list.innerHTML = state.cart
    .map(
      (item) => `
    <div class="cart-item-row">
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>${formatVND(item.price * item.qty)}</span>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1">−</button>
        <strong>${item.qty}</strong>
        <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1">+</button>
      </div>
    </div>
  `
    )
    .join('');
}

/* =========================================================
   MODALS: INFO / AUTH / FEEDBACK / NEWS
   ========================================================= */
function openInfoModal(title, htmlBody, isLarge = false) {
  const dialog = document.getElementById('infoModalDialog');
  dialog.classList.toggle('modal-lg', isLarge);
  dialog.classList.toggle('modal-md', !isLarge);
  document.getElementById('infoModalTitle').textContent = title;
  document.getElementById('infoModalBody').innerHTML = htmlBody;
  document.getElementById('infoModal').hidden = false;
}

function setLanguage(lang) {
  state.lang = lang;
  document.getElementById('langVi').classList.toggle('active', lang === 'vi');
  document.getElementById('langEn').classList.toggle('active', lang === 'en');
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
}

/* =========================================================
   GLOBAL EVENT WIRING
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  loadSession();
  syncMenuFromServer();
  renderMegaMenu();
  renderNews();
  initCarousel();
  initDeliveryAndLocator();
  updateCartUI();

  // Language switchers
  document.getElementById('langVi').addEventListener('click', () => setLanguage('vi'));
  document.getElementById('langEn').addEventListener('click', () => setLanguage('en'));

  // Mobile drawer
  const mobileDrawer = document.getElementById('mobileDrawer');
  document.getElementById('mobileToggle').addEventListener('click', () => mobileDrawer.classList.add('open'));
  document.getElementById('closeMobileDrawer').addEventListener('click', () => mobileDrawer.classList.remove('open'));
  mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
  });

  // Delegated click handlers
  document.body.addEventListener('click', (e) => {
    const authBtn = e.target.closest('.auth-link[data-auth]');
    if (authBtn) {
      state.pendingCheckoutAfterAuth = false;
      mobileDrawer.classList.remove('open');
      openAuthModal(authBtn.dataset.auth);
      return;
    }

    const orderBtn = e.target.closest('.open-order-btn');
    if (orderBtn) {
      openMenuModal(orderBtn.dataset.category || 'all');
      return;
    }

    const catTab = e.target.closest('.menu-cat-tab');
    if (catTab) {
      state.activeCategory = catTab.dataset.cat;
      renderMenuTabs();
      renderMenuItems();
      return;
    }

    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) {
      addToCart(addBtn.dataset.id);
      return;
    }

    const qtyBtn = e.target.closest('.qty-btn');
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
      return;
    }

    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      document.getElementById(closeBtn.dataset.close).hidden = true;
      return;
    }

    const newsCard = e.target.closest('.news-card');
    if (newsCard) {
      const news = NEWS_DATA[Number(newsCard.dataset.newsIdx)];
      openInfoModal(
        news.title,
        `<img src="${news.img}" alt="${news.title}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;margin-bottom:14px;" />
         <p style="line-height:1.65;">${news.full}</p>`
      );
      return;
    }

    const svcBtn = e.target.closest('.service-detail-btn');
    if (svcBtn) {
      const svc = SERVICE_DETAILS[svcBtn.dataset.service];
      openInfoModal(
        svc.title,
        `<p style="line-height:1.65;margin-bottom:18px;">${svc.body}</p>
         <button type="button" class="btn btn-red" data-close="infoModal">ĐÃ HIỂU</button>`
      );
    }
  });

  // Close modals on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  // Cart drawer triggers
  const openCart = () => {
    document.getElementById('menuModal').hidden = true;
    document.getElementById('cartDrawerBackdrop').hidden = false;
  };
  document.getElementById('headerCartBtn').addEventListener('click', openCart);
  document.getElementById('floatingCartPill').addEventListener('click', openCart);
  document.getElementById('modalViewCartBtn').addEventListener('click', openCart);

  // Checkout button — REQUIRE LOGIN
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Giỏ hàng đang trống!');
      return;
    }
    document.getElementById('cartDrawerBackdrop').hidden = true;
    if (!state.currentUser) {
      state.pendingCheckoutAfterAuth = true;
      showToast('Vui lòng đăng nhập để tiếp tục đặt hàng!');
      openAuthModal('login', '🔒 Bạn cần đăng nhập hoặc đăng ký tài khoản MCDono để hoàn tất đặt hàng.');
      return;
    }
    openCreativeCheckoutModal();
  });

  // Feedback modal
  document.getElementById('feedbackTab').addEventListener('click', () => {
    openInfoModal(
      'GÓP Ý CHO MCDONO',
      `<form class="jb-form" id="feedbackForm">
        <div><label>Họ và tên</label><input type="text" required placeholder="Tên của bạn" /></div>
        <div><label>Cửa hàng đã trải nghiệm</label><input type="text" placeholder="VD: MCDono Sunrise Tower" /></div>
        <div><label>Nội dung góp ý</label><textarea rows="4" required placeholder="Chia sẻ cảm nhận của bạn..."></textarea></div>
        <button type="submit" class="btn btn-red">GỬI GÓP Ý</button>
      </form>`
    );
    document.getElementById('feedbackForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const inputs = e.target.querySelectorAll('input, textarea');
      try {
        await apiRequest('/api/feedbacks', {
          method: 'POST',
          body: JSON.stringify({
            name: inputs[0].value.trim(),
            store: inputs[1].value.trim(),
            message: inputs[2].value.trim(),
          }),
        });
      } catch (_) {}
      document.getElementById('infoModal').hidden = true;
      showToast('Cảm ơn bạn đã gửi góp ý cho MCDono!');
    });
  });

  // News "Xem thêm"
  document.getElementById('newsMoreBtn').addEventListener('click', () => {
    showToast('Đang hiển thị 4 tin tức nổi bật mới nhất từ MCDono Việt Nam.');
  });

  // Cookie bar
  const cookieBar = document.getElementById('cookieBar');
  document.getElementById('acceptCookieBtn').addEventListener('click', () => {
    cookieBar.hidden = true;
    showToast('Đã lưu tùy chọn chấp nhận Cookie.');
  });
  document.getElementById('rejectCookieBtn').addEventListener('click', () => {
    cookieBar.hidden = true;
  });
  document.getElementById('closeCookieBtn').addEventListener('click', () => {
    cookieBar.hidden = true;
  });
  document.getElementById('openCookieSettings').addEventListener('click', () => {
    cookieBar.hidden = false;
  });
});
