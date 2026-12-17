#!/usr/bin/env python3
"""
MCDono Vietnam — Backend Server & Static Host
Supports local SQLite (zero dependencies) AND Cloud PostgreSQL via DATABASE_URL
(for Render / Railway / Supabase / Neon free-tier cloud deployment).
"""

import hashlib
import json
import os
import sqlite3
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "mcdono.db")
DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
USE_PG = bool(DATABASE_URL)
PORT = int(os.environ.get("PORT", "8787"))

if USE_PG:
    import psycopg
    from psycopg.rows import dict_row

SEED_MENU = [
    ("cb145", "combo", "Combo Tiệc Gà Giòn Sum Vầy (2-3 Người)", "3 miếng Gà Giòn Hạnh Phúc + 1 Mỳ Ý MCDono + 1 Khoai tây chiên vừa + 2 Pepsi vừa", 145000, "chickenjoy.jpg"),
    ("cb99", "combo", "Combo Gà Giòn + Mỳ Ý MCDono", "1 miếng Gà Giòn Hạnh Phúc + 1 Mỳ Ý Sốt Bò Băm + 1 Pepsi vừa", 79000, "spaghetti.jpg"),
    ("cj1", "chickenjoy", "1 Miếng Gà Giòn Hạnh Phúc", "Gà rán giòn rụm bên ngoài, mọng nước bên trong, kèm sốt chấm đặc trưng MCDono.", 33000, "chickenjoy.jpg"),
    ("cj2", "chickenjoy", "2 Miếng Gà Giòn Hạnh Phúc + Khoai + Nước", "2 miếng Gà Giòn Hạnh Phúc, khoai tây chiên giòn và 1 ly Pepsi mát lạnh.", 89000, "chickenjoy.jpg"),
    ("sp1", "spaghetti", "Mỳ Ý Sốt Bò Băm MCDono", "Sợi mỳ dai ngon phủ sốt bò băm đậm đà, xúc xích thái lát và phô mai.", 35000, "spaghetti.jpg"),
    ("sp2", "spaghetti", "Mỳ Ý MCDono Lớn + 1 Gà Giòn", "Phần Mỳ Ý cỡ lớn kết hợp cùng 1 miếng Gà Giòn Hạnh Phúc.", 75000, "spaghetti.jpg"),
    ("sc1", "spicy", "1 Miếng Gà Sốt Cay Nồng", "Gà giòn áo lớp sốt cay nồng đậm vị, kích thích mọi giác quan.", 35000, "spicy-chicken.jpg"),
    ("sc2", "spicy", "2 Miếng Gà Sốt Cay + Cơm Trắng", "2 miếng Gà Sốt Cay nóng hổi ăn kèm cơm trắng dẻo thơm.", 78000, "spicy-chicken.jpg"),
    ("bg1", "burger", "Burger Gà Giòn Tan", "Phi-lê ức gà chiên giòn, xà lách tươi và sốt mayonnaise béo ngậy.", 35000, "chickenjoy.jpg"),
    ("bg2", "burger", "Cơm Gà Giòn Hạnh Phúc", "Cơm trắng nóng hổi cùng 1 miếng Gà Giòn Hạnh Phúc và xà lách.", 45000, "chickenjoy.jpg"),
    ("sd1", "sides", "Khoai Tây Chiên Lắc Phô Mai (Lớn)", "Khoai tây chiên vàng giòn phủ bột phô mai thơm lừng.", 25000, "chickenjoy.jpg"),
    ("ds1", "dessert", "Kem Sundae Sô-cô-la", "Kem tươi vani mát lạnh rưới sốt sô-cô-la đậm đà.", 15000, "dessert.jpg"),
    ("ds2", "dessert", "Bánh Xoài Đào Giòn", "Vỏ bánh chiên giòn rụm ôm trọn nhân xoài đào ngọt thanh.", 18000, "dessert.jpg"),
    ("dr1", "drinks", "Trà Đào Hạt Chia", "Trà đào thanh mát kết hợp hạt chia giải nhiệt cực đã.", 22000, "dessert.jpg"),
    ("dr2", "drinks", "Pepsi Tươi (Lớn)", "Nước ngọt có ga mát lạnh sảng khoái.", 17000, "dessert.jpg"),
]


def hash_pw(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def get_db():
    if USE_PG:
        return psycopg.connect(DATABASE_URL, row_factory=dict_row)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def q(sql: str) -> str:
    """Convert ? placeholders to %s when running on PostgreSQL."""
    return sql.replace("?", "%s") if USE_PG else sql


def db_fetchall(conn, sql: str, params=()):
    cur = conn.execute(q(sql), params)
    return [dict(r) for r in cur.fetchall()]


def db_fetchone(conn, sql: str, params=()):
    cur = conn.execute(q(sql), params)
    row = cur.fetchone()
    return dict(row) if row is not None else None


def db_scalar(conn, sql: str, params=()):
    cur = conn.execute(q(sql), params)
    row = cur.fetchone()
    if row is None:
        return 0
    return next(iter(dict(row).values()))


def init_db():
    conn = get_db()
    id_auto = "SERIAL PRIMARY KEY" if USE_PG else "INTEGER PRIMARY KEY AUTOINCREMENT"
    stmts = [
        """
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            contact TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            address TEXT DEFAULT '',
            role TEXT DEFAULT 'customer',
            created_at TEXT NOT NULL
        )
        """,
        """
        CREATE TABLE IF NOT EXISTS menu_items (
            id TEXT PRIMARY KEY,
            category TEXT NOT NULL,
            name TEXT NOT NULL,
            description TEXT DEFAULT '',
            price INTEGER NOT NULL,
            img TEXT DEFAULT 'chickenjoy.jpg',
            available INTEGER DEFAULT 1
        )
        """,
        """
        CREATE TABLE IF NOT EXISTS orders (
            code TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            customer_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            address TEXT NOT NULL,
            note TEXT DEFAULT '',
            mode TEXT DEFAULT 'delivery',
            payment TEXT DEFAULT 'cod',
            voucher TEXT DEFAULT '',
            items_json TEXT NOT NULL,
            total INTEGER NOT NULL,
            status TEXT DEFAULT 'pending',
            created_at TEXT NOT NULL,
            created_ts BIGINT DEFAULT 0
        )
        """,
        f"""
        CREATE TABLE IF NOT EXISTS feedbacks (
            id {id_auto},
            name TEXT NOT NULL,
            store TEXT DEFAULT '',
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """,
    ]
    for s in stmts:
        conn.execute(s)

    # Ensure created_ts exists on older local SQLite DBs
    if not USE_PG:
        cols = [r["name"] for r in conn.execute("PRAGMA table_info(orders)").fetchall()]
        if "created_ts" not in cols:
            conn.execute("ALTER TABLE orders ADD COLUMN created_ts INTEGER DEFAULT 0")

    now = time.strftime("%d/%m/%Y %H:%M")
    insert_user_sql = (
        "INSERT INTO users (id, name, contact, password_hash, address, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING"
        if USE_PG
        else "INSERT OR IGNORE INTO users (id, name, contact, password_hash, address, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
    conn.execute(q(insert_user_sql), ("u_admin", "Quản Trị Viên MCDono", "admin@mcdono.vn", hash_pw("admin123"), "188 Nguyễn Văn Trỗi, Phú Nhuận", "admin", now))
    conn.execute(q(insert_user_sql), ("u_demo", "Khách Hàng Thân Thiết", "0901234567", hash_pw("123456"), "188 Nguyễn Văn Trỗi, Phú Nhuận, TP.HCM", "customer", now))

    menu_count = db_scalar(conn, "SELECT COUNT(*) AS cnt FROM menu_items")
    if menu_count == 0:
        for item in SEED_MENU:
            conn.execute(
                q("INSERT INTO menu_items (id, category, name, description, price, img, available) VALUES (?, ?, ?, ?, ?, ?, 1)"),
                item,
            )

    conn.commit()
    conn.close()


class MCDonoHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def send_json(self, status: int, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_OPTIONS(self):
        self.send_json(200, {"ok": True})

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        if path == "/api/health":
            return self.send_json(200, {"ok": True, "service": "MCDono Backend", "db": "postgresql" if USE_PG else "sqlite"})

        if path == "/api/menu":
            conn = get_db()
            include_all = qs.get("all", ["0"])[0] == "1"
            sql = 'SELECT id, category, name, description AS "desc", price, img, available FROM menu_items'
            if not include_all:
                sql += " WHERE available = 1"
            rows = db_fetchall(conn, sql)
            conn.close()
            return self.send_json(200, rows)

        if path == "/api/orders":
            conn = get_db()
            user_id = qs.get("user_id", [None])[0]
            if user_id:
                rows = db_fetchall(conn, "SELECT * FROM orders WHERE user_id = ? ORDER BY created_ts DESC, code DESC", (user_id,))
            else:
                rows = db_fetchall(conn, "SELECT * FROM orders ORDER BY created_ts DESC, code DESC")
            conn.close()
            result = []
            for d in rows:
                d["items"] = json.loads(d.pop("items_json", "[]"))
                result.append(d)
            return self.send_json(200, result)

        if path == "/api/users":
            conn = get_db()
            rows = db_fetchall(conn, "SELECT id, name, contact, address, role, created_at FROM users ORDER BY created_at DESC")
            conn.close()
            return self.send_json(200, rows)

        if path == "/api/feedbacks":
            conn = get_db()
            rows = db_fetchall(conn, "SELECT * FROM feedbacks ORDER BY id DESC")
            conn.close()
            return self.send_json(200, rows)

        if path == "/api/stats":
            conn = get_db()
            total_revenue = db_scalar(conn, "SELECT COALESCE(SUM(total), 0) AS v FROM orders WHERE status != 'cancelled'")
            total_orders = db_scalar(conn, "SELECT COUNT(*) AS v FROM orders")
            pending_orders = db_scalar(conn, "SELECT COUNT(*) AS v FROM orders WHERE status IN ('pending', 'preparing', 'delivering')")
            total_users = db_scalar(conn, "SELECT COUNT(*) AS v FROM users WHERE role = 'customer'")
            total_menu = db_scalar(conn, "SELECT COUNT(*) AS v FROM menu_items")
            conn.close()
            return self.send_json(
                200,
                {
                    "totalRevenue": total_revenue,
                    "totalOrders": total_orders,
                    "pendingOrders": pending_orders,
                    "totalUsers": total_users,
                    "totalMenu": total_menu,
                },
            )

        return super().do_GET()

    def do_POST(self):
        path = urlparse(self.path).path
        data = self.read_json()

        if path == "/api/auth/register":
            name = (data.get("name") or "").strip()
            contact = (data.get("contact") or "").strip()
            password = data.get("password") or ""
            address = (data.get("address") or "").strip()
            if not name or not contact or len(password) < 6:
                return self.send_json(400, {"error": "Vui lòng nhập đầy đủ thông tin (mật khẩu tối thiểu 6 ký tự)."})

            conn = get_db()
            exists = db_fetchone(conn, "SELECT id FROM users WHERE LOWER(contact) = LOWER(?)", (contact,))
            if exists:
                conn.close()
                return self.send_json(409, {"error": "Số điện thoại hoặc Email này đã được đăng ký!"})

            uid = f"u_{int(time.time() * 1000)}"
            now = time.strftime("%d/%m/%Y %H:%M")
            conn.execute(
                q("INSERT INTO users (id, name, contact, password_hash, address, role, created_at) VALUES (?, ?, ?, ?, ?, 'customer', ?)"),
                (uid, name, contact, hash_pw(password), address, now),
            )
            conn.commit()
            conn.close()
            return self.send_json(201, {"id": uid, "name": name, "contact": contact, "address": address, "role": "customer"})

        if path == "/api/auth/login":
            contact = (data.get("contact") or "").strip()
            password = data.get("password") or ""
            conn = get_db()
            user = db_fetchone(
                conn,
                "SELECT id, name, contact, address, role FROM users WHERE LOWER(contact) = LOWER(?) AND password_hash = ?",
                (contact, hash_pw(password)),
            )
            conn.close()
            if not user:
                return self.send_json(401, {"error": "Số điện thoại/Email hoặc mật khẩu không chính xác!"})
            return self.send_json(200, user)

        if path == "/api/orders":
            code = data.get("code") or f"CJ{int(time.time()) % 1000000:06d}"
            now = data.get("createdAt") or time.strftime("%d/%m/%Y %H:%M")
            ts = int(time.time() * 1000)
            conn = get_db()
            conn.execute(
                q(
                    """
                    INSERT INTO orders (code, user_id, customer_name, phone, address, note, mode, payment, voucher, items_json, total, status, created_at, created_ts)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
                    """
                ),
                (
                    code,
                    data.get("userId", ""),
                    data.get("customerName", ""),
                    data.get("phone", ""),
                    data.get("address", ""),
                    data.get("note", ""),
                    data.get("mode", "delivery"),
                    data.get("payment", "cod"),
                    data.get("voucher") or "",
                    json.dumps(data.get("items", []), ensure_ascii=False),
                    int(data.get("total", 0)),
                    now,
                    ts,
                ),
            )
            conn.commit()
            conn.close()
            return self.send_json(201, {"ok": True, "code": code})

        if path == "/api/menu":
            mid = f"m_{int(time.time() * 1000)}"
            conn = get_db()
            conn.execute(
                q("INSERT INTO menu_items (id, category, name, description, price, img, available) VALUES (?, ?, ?, ?, ?, ?, 1)"),
                (
                    mid,
                    data.get("category", "chickenjoy"),
                    data.get("name", "Món mới"),
                    data.get("desc", ""),
                    int(data.get("price", 35000)),
                    data.get("img", "chickenjoy.jpg"),
                ),
            )
            conn.commit()
            conn.close()
            return self.send_json(201, {"ok": True, "id": mid})

        if path == "/api/feedbacks":
            now = time.strftime("%d/%m/%Y %H:%M")
            conn = get_db()
            conn.execute(
                q("INSERT INTO feedbacks (name, store, message, created_at) VALUES (?, ?, ?, ?)"),
                (data.get("name", ""), data.get("store", ""), data.get("message", ""), now),
            )
            conn.commit()
            conn.close()
            return self.send_json(201, {"ok": True})

        return self.send_json(404, {"error": "Endpoint not found"})

    def do_PATCH(self):
        path = urlparse(self.path).path
        data = self.read_json()

        if path.startswith("/api/orders/"):
            code = path.split("/api/orders/", 1)[1]
            status = data.get("status")
            if status not in ("pending", "preparing", "delivering", "completed", "cancelled"):
                return self.send_json(400, {"error": "Trạng thái không hợp lệ"})
            conn = get_db()
            conn.execute(q("UPDATE orders SET status = ? WHERE code = ?"), (status, code))
            conn.commit()
            conn.close()
            return self.send_json(200, {"ok": True, "code": code, "status": status})

        if path.startswith("/api/menu/"):
            mid = path.split("/api/menu/", 1)[1]
            conn = get_db()
            if "available" in data:
                conn.execute(q("UPDATE menu_items SET available = ? WHERE id = ?"), (1 if data["available"] else 0, mid))
            if "price" in data:
                conn.execute(q("UPDATE menu_items SET price = ? WHERE id = ?"), (int(data["price"]), mid))
            if "name" in data:
                conn.execute(q("UPDATE menu_items SET name = ? WHERE id = ?"), (data["name"], mid))
            conn.commit()
            conn.close()
            return self.send_json(200, {"ok": True, "id": mid})

        return self.send_json(404, {"error": "Endpoint not found"})

    def do_DELETE(self):
        path = urlparse(self.path).path
        if path.startswith("/api/menu/"):
            mid = path.split("/api/menu/", 1)[1]
            conn = get_db()
            conn.execute(q("DELETE FROM menu_items WHERE id = ?"), (mid,))
            conn.commit()
            conn.close()
            return self.send_json(200, {"ok": True})
        return self.send_json(404, {"error": "Endpoint not found"})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), MCDonoHandler)
    db_mode = "PostgreSQL (Cloud)" if USE_PG else f"SQLite ({DB_PATH})"
    print(f"MCDono Backend & Storefront running at http://0.0.0.0:{PORT}/ [{db_mode}]")
    server.serve_forever()
