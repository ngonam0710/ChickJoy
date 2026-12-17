const STATUS_LABELS = {
  pending: { text: 'Chờ xác nhận', cls: 'st-pending' },
  preparing: { text: 'Đang chế biến', cls: 'st-preparing' },
  delivering: { text: 'Đang giao', cls: 'st-delivering' },
  completed: { text: 'Hoàn thành', cls: 'st-completed' },
  cancelled: { text: 'Đã hủy', cls: 'st-cancelled' },
};

const PAY_LABELS = {
  cod: 'Tiền mặt (COD)',
  vietqr: 'VietQR',
  momo: 'Ví MoMo QR',
  card: 'Thẻ ngân hàng',
};

const formatVND = (n) => `${Number(n || 0).toLocaleString('vi-VN')}đ`;

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

let allOrders = [];

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Lỗi máy chủ');
  return data;
}

function checkAdminSession() {
  try {
    const u = JSON.parse(localStorage.getItem('mcdono_admin_session') || 'null');
    if (u && u.role === 'admin') {
      showDashboard();
      return;
    }
  } catch (_) {}
  document.getElementById('adminLoginSection').hidden = false;
  document.getElementById('adminDashboard').hidden = true;
  document.getElementById('adminLogoutBtn').hidden = true;
}

function showDashboard() {
  document.getElementById('adminLoginSection').hidden = true;
  document.getElementById('adminDashboard').hidden = false;
  document.getElementById('adminLogoutBtn').hidden = false;
  loadAllAdminData();
}

async function loadAllAdminData() {
  try {
    const [stats, orders, menu, users, feedbacks] = await Promise.all([
      api('/api/stats'),
      api('/api/orders'),
      api('/api/menu?all=1'),
      api('/api/users'),
      api('/api/feedbacks'),
    ]);

    document.getElementById('kpiRevenue').textContent = formatVND(stats.totalRevenue);
    document.getElementById('kpiOrders').textContent = stats.totalOrders;
    document.getElementById('kpiPending').textContent = stats.pendingOrders;
    document.getElementById('kpiUsersMenu').textContent = `${stats.totalUsers} / ${stats.totalMenu}`;

    allOrders = orders;
    renderOrdersTable();
    renderMenuTable(menu);
    renderUsersAndFeedbacks(users, feedbacks);
  } catch (err) {
    toast(`Không tải được dữ liệu: ${err.message}`);
  }
}

function renderOrdersTable() {
  const filter = document.getElementById('orderStatusFilter').value;
  const list = filter === 'all' ? allOrders : allOrders.filter((o) => o.status === filter);
  const tbody = document.getElementById('ordersTableBody');

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#777;padding:24px;">Chưa có đơn hàng nào.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((o) => {
      const st = STATUS_LABELS[o.status] || STATUS_LABELS.pending;
      const itemsText = (o.items || []).map((i) => `${i.qty}x ${i.name}`).join('<br/>');
      return `
        <tr>
          <td><strong>#${o.code}</strong><br/><small style="color:#777;">${o.created_at}</small></td>
          <td><strong>${o.customer_name}</strong><br/><small>${o.phone}</small><br/><small style="color:#666;">${o.address}</small></td>
          <td>${itemsText}</td>
          <td>${PAY_LABELS[o.payment] || o.payment}${o.voucher ? `<br/><small style="color:#2ecc71;">Mã: ${o.voucher}</small>` : ''}</td>
          <td><strong style="color:#e31837;">${formatVND(o.total)}</strong></td>
          <td><span class="status-pill ${st.cls}">${st.text}</span></td>
          <td>
            <select class="order-status-select" data-code="${o.code}" style="padding:6px;border-radius:6px;border:1px solid #ddd;">
              ${Object.entries(STATUS_LABELS)
                .map(([k, v]) => `<option value="${k}" ${o.status === k ? 'selected' : ''}>${v.text}</option>`)
                .join('')}
            </select>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderMenuTable(menu) {
  const tbody = document.getElementById('menuTableBody');
  tbody.innerHTML = menu
    .map(
      (m) => `
    <tr>
      <td><img src="${m.img}" alt="${m.name}" style="width:52px;height:52px;object-fit:cover;border-radius:8px;" /></td>
      <td><strong>${m.name}</strong><br/><small style="color:#666;">${m.desc || ''}</small></td>
      <td><code>${m.category}</code></td>
      <td>
        <input type="number" class="menu-price-input" data-id="${m.id}" value="${m.price}" step="1000" style="width:100px;padding:6px;border:1px solid #ddd;border-radius:6px;" />
      </td>
      <td>
        <button type="button" class="btn btn-sm ${m.available ? 'btn-yellow' : 'btn-outline'}" style="${!m.available ? 'background:#eee;color:#666;' : ''}" data-toggle-id="${m.id}" data-avail="${m.available ? 0 : 1}">
          ${m.available ? 'Đang bán' : 'Tạm ẩn'}
        </button>
      </td>
      <td>
        <button type="button" class="btn btn-red btn-sm" data-del-id="${m.id}">Xóa</button>
      </td>
    </tr>
  `
    )
    .join('');
}

function renderUsersAndFeedbacks(users, feedbacks) {
  document.getElementById('usersTableBody').innerHTML = users
    .map(
      (u) => `
    <tr>
      <td><strong>${u.name}</strong></td>
      <td>${u.contact}</td>
      <td>${u.address || '-'}</td>
      <td><code>${u.role}</code></td>
      <td>${u.created_at}</td>
    </tr>
  `
    )
    .join('');

  const fbBody = document.getElementById('feedbacksTableBody');
  fbBody.innerHTML =
    feedbacks.length === 0
      ? '<tr><td colspan="4" style="text-align:center;color:#777;">Chưa có góp ý nào.</td></tr>'
      : feedbacks
          .map(
            (f) => `
        <tr>
          <td><strong>${f.name}</strong></td>
          <td>${f.store || '-'}</td>
          <td>${f.message}</td>
          <td>${f.created_at}</td>
        </tr>
      `
          )
          .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  checkAdminSession();

  document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('adminLoginErr');
    errEl.hidden = true;
    try {
      const user = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          contact: document.getElementById('adminContact').value.trim(),
          password: document.getElementById('adminPassword').value,
        }),
      });
      if (user.role !== 'admin') {
        errEl.textContent = 'Tài khoản này không có quyền Quản trị viên!';
        errEl.hidden = false;
        return;
      }
      localStorage.setItem('mcdono_admin_session', JSON.stringify(user));
      showDashboard();
      toast('Đăng nhập trang quản trị thành công!');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  });

  document.getElementById('adminLogoutBtn').addEventListener('click', () => {
    localStorage.removeItem('mcdono_admin_session');
    checkAdminSession();
  });

  document.getElementById('refreshAllBtn').addEventListener('click', () => {
    loadAllAdminData();
    toast('Đã làm mới dữ liệu!');
  });

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.tab;
      document.getElementById('tabOrders').hidden = target !== 'orders';
      document.getElementById('tabMenu').hidden = target !== 'menu';
      document.getElementById('tabUsers').hidden = target !== 'users';
    });
  });

  document.getElementById('orderStatusFilter').addEventListener('change', renderOrdersTable);

  // Order status update
  document.getElementById('ordersTableBody').addEventListener('change', async (e) => {
    const sel = e.target.closest('.order-status-select');
    if (!sel) return;
    try {
      await api(`/api/orders/${sel.dataset.code}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: sel.value }),
      });
      toast(`Đã cập nhật trạng thái đơn #${sel.dataset.code}`);
      loadAllAdminData();
    } catch (err) {
      toast(err.message);
    }
  });

  // Add menu item
  document.getElementById('addMenuForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api('/api/menu', {
        method: 'POST',
        body: JSON.stringify({
          name: document.getElementById('newItemName').value.trim(),
          category: document.getElementById('newItemCategory').value,
          price: Number(document.getElementById('newItemPrice').value),
          img: document.getElementById('newItemImg').value,
          desc: document.getElementById('newItemDesc').value.trim(),
        }),
      });
      e.target.reset();
      toast('Đã thêm món mới vào thực đơn!');
      loadAllAdminData();
    } catch (err) {
      toast(err.message);
    }
  });

  // Menu table actions (toggle available, edit price, delete)
  document.getElementById('menuTableBody').addEventListener('click', async (e) => {
    const toggleBtn = e.target.closest('[data-toggle-id]');
    if (toggleBtn) {
      await api(`/api/menu/${toggleBtn.dataset.toggleId}`, {
        method: 'PATCH',
        body: JSON.stringify({ available: Number(toggleBtn.dataset.avail) === 1 }),
      });
      toast('Đã cập nhật trạng thái món!');
      loadAllAdminData();
      return;
    }

    const delBtn = e.target.closest('[data-del-id]');
    if (delBtn) {
      await api(`/api/menu/${delBtn.dataset.delId}`, { method: 'DELETE' });
      toast('Đã xóa món khỏi thực đơn!');
      loadAllAdminData();
    }
  });

  document.getElementById('menuTableBody').addEventListener('change', async (e) => {
    const priceInput = e.target.closest('.menu-price-input');
    if (!priceInput) return;
    await api(`/api/menu/${priceInput.dataset.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ price: Number(priceInput.value) }),
    });
    toast('Đã cập nhật giá bán!');
  });
});
