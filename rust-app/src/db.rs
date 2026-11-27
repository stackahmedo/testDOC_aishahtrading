use crate::models::{
    format_yen, CompanySettings, Customer, DashboardStats, Document, ImportRecord, Product,
    RankedItem, UserAccount,
};
use rusqlite::{params, Connection, Result};
use std::sync::{Arc, Mutex};

#[derive(Clone)]
pub struct Database {
    conn: Arc<Mutex<Connection>>,
}

impl Database {
    pub fn open(path: &str) -> Result<Self> {
        let conn = Connection::open(path)?;
        let db = Self {
            conn: Arc::new(Mutex::new(conn)),
        };
        db.init_schema()?;
        db.seed_if_empty()?;
        Ok(db)
    }

    fn init_schema(&self) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute_batch(
            "
            CREATE TABLE IF NOT EXISTS customers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                code TEXT NOT NULL,
                company TEXT NOT NULL,
                contact TEXT NOT NULL,
                phone TEXT NOT NULL,
                email TEXT NOT NULL,
                address TEXT NOT NULL,
                payment_terms TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'Active'
            );

            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                code TEXT NOT NULL,
                barcode TEXT NOT NULL,
                name TEXT NOT NULL,
                brand TEXT NOT NULL,
                category TEXT NOT NULL,
                unit TEXT NOT NULL,
                cost_price INTEGER NOT NULL,
                sell_price INTEGER NOT NULL,
                tax_rate INTEGER NOT NULL DEFAULT 10,
                stock INTEGER NOT NULL DEFAULT 0,
                status TEXT NOT NULL DEFAULT 'Active'
            );

            CREATE TABLE IF NOT EXISTS documents (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                doc_number TEXT NOT NULL,
                doc_type TEXT NOT NULL,
                issue_date TEXT NOT NULL,
                due_date TEXT NOT NULL,
                company_name TEXT NOT NULL,
                contact_name TEXT NOT NULL,
                subject TEXT NOT NULL,
                payment_method TEXT NOT NULL,
                subtotal INTEGER NOT NULL,
                tax_amount INTEGER NOT NULL,
                total_amount INTEGER NOT NULL,
                status TEXT NOT NULL,
                creator TEXT NOT NULL,
                notes TEXT NOT NULL DEFAULT ''
            );

            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                code TEXT NOT NULL,
                username TEXT NOT NULL,
                display_name TEXT NOT NULL,
                role TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'Active',
                last_login TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS imports (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                imported_at TEXT NOT NULL,
                import_type TEXT NOT NULL,
                file_name TEXT NOT NULL,
                record_count INTEGER NOT NULL,
                status TEXT NOT NULL,
                user_name TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS settings (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                company_name TEXT NOT NULL,
                address TEXT NOT NULL,
                phone TEXT NOT NULL,
                fax TEXT NOT NULL,
                email TEXT NOT NULL,
                website TEXT NOT NULL,
                reg_number TEXT NOT NULL,
                representative TEXT NOT NULL,
                bank_info TEXT NOT NULL,
                prefix_quotation TEXT NOT NULL,
                prefix_invoice TEXT NOT NULL,
                prefix_delivery TEXT NOT NULL,
                prefix_receipt TEXT NOT NULL,
                default_tax_rate INTEGER NOT NULL,
                paper_size TEXT NOT NULL
            );
            ",
        )?;
        Ok(())
    }

    fn seed_if_empty(&self) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        let cust_count: i64 = conn.query_row("SELECT COUNT(*) FROM customers", [], |r| r.get(0))?;
        if cust_count == 0 {
            let customers = [
                ("C001", "Yamada Trading Co., Ltd.", "Taro Yamada", "03-1234-5678", "yamada@example.jp", "Chiyoda-ku, Tokyo 100-0001", "Net 30", "Active"),
                ("C002", "Sato Bussan Co., Ltd.", "Hanako Sato", "03-2345-6789", "sato@example.jp", "Minato-ku, Tokyo 105-0001", "Net 30", "Active"),
                ("C003", "Tanaka Industries Co., Ltd.", "Jiro Tanaka", "06-3456-7890", "tanaka@example.jp", "Chuo-ku, Osaka 540-0001", "Cash on Delivery", "Active"),
                ("C004", "Suzuki Store", "Saburo Suzuki", "03-4567-8901", "suzuki@example.jp", "Shinjuku-ku, Tokyo 160-0022", "Net 30", "Active"),
                ("C005", "Takahashi Seisakusho", "Misaki Takahashi", "052-5678-9012", "takahashi@example.jp", "Naka-ku, Nagoya, Aichi", "Net 40", "Active"),
                ("C006", "Ito Trading Co., Ltd.", "Kenichi Ito", "092-6789-0123", "ito@example.jp", "Hakata-ku, Fukuoka", "Net 30", "Pending"),
                ("C007", "Watanabe Industries", "Yumi Watanabe", "011-7890-1234", "watanabe@example.jp", "Chuo-ku, Sapporo, Hokkaido", "Net 30", "Active"),
            ];
            for c in customers {
                conn.execute(
                    "INSERT INTO customers (code, company, contact, phone, email, address, payment_terms, status) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)",
                    params![c.0, c.1, c.2, c.3, c.4, c.5, c.6, c.7],
                )?;
            }
        }

        let prod_count: i64 = conn.query_row("SELECT COUNT(*) FROM products", [], |r| r.get(0))?;
        if prod_count == 0 {
            let products = [
                ("P001", "4901234567890", "Office Chair Premium", "ErgoTech", "Furniture", "pcs", 15000, 25000, 10, 45, "Active"),
                ("P002", "4901234567891", "Desk Lamp LED", "LightPro", "Lighting", "pcs", 3000, 5500, 10, 120, "Active"),
                ("P003", "4901234567892", "Computer Monitor 24in", "ViewMax", "Electronics", "pcs", 20000, 35000, 10, 28, "Active"),
                ("P004", "4901234567893", "Wireless Mouse Pro", "TechGear", "Electronics", "pcs", 1500, 3000, 10, 200, "Active"),
                ("P005", "4901234567894", "Office Desk 150cm", "WorkSpace", "Furniture", "pcs", 25000, 45000, 10, 15, "Active"),
                ("P006", "4901234567895", "Filing Cabinet 4-Drawer", "StoragePlus", "Storage", "pcs", 18000, 32000, 10, 22, "Active"),
                ("P007", "4901234567896", "Multifunction Printer A3", "PrintMaster", "Electronics", "pcs", 35000, 58000, 10, 12, "Active"),
            ];
            for p in products {
                conn.execute(
                    "INSERT INTO products (code, barcode, name, brand, category, unit, cost_price, sell_price, tax_rate, stock, status) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)",
                    params![p.0, p.1, p.2, p.3, p.4, p.5, p.6, p.7, p.8, p.9, p.10],
                )?;
            }
        }

        let doc_count: i64 = conn.query_row("SELECT COUNT(*) FROM documents", [], |r| r.get(0))?;
        if doc_count == 0 {
            let docs = [
                ("INV-2026-0156", "invoice", "2026-11-27", "2026-12-27", "Yamada Trading Co., Ltd.", "Taro Yamada", "Q4 Office Furniture Supply", "Bank Transfer", 772727, 77273, 850000, "Unpaid", "Admin", "Bank transfer within 30 days."),
                ("QUO-2026-0287", "quotation", "2026-11-26", "2026-12-10", "Sato Bussan Co., Ltd.", "Hanako Sato", "Tokyo HQ Monitor Upgrade", "Bank Transfer", 1136364, 113636, 1250000, "Approved", "Sasaki", "Valid for 14 days from issue."),
                ("DEL-2026-0198", "delivery", "2026-11-25", "2026-11-25", "Tanaka Industries Co., Ltd.", "Jiro Tanaka", "Osaka Branch Lighting Batch", "Cash on Delivery", 613636, 61364, 675000, "Completed", "Admin", "Delivered to Dock B."),
                ("REC-2026-0142", "receipt", "2026-11-24", "2026-11-24", "Suzuki Store", "Saburo Suzuki", "November Supplies Settlement", "Bank Transfer", 290909, 29091, 320000, "Paid", "Takahashi", "Received with thanks."),
                ("INV-2026-0155", "invoice", "2026-11-23", "2026-12-23", "Takahashi Seisakusho", "Misaki Takahashi", "A3 Printer & Cabinet Order", "Bank Transfer", 859091, 85909, 945000, "Paid", "Admin", ""),
                ("QUO-2026-0286", "quotation", "2026-11-22", "2026-12-06", "Ito Trading Co., Ltd.", "Kenichi Ito", "Fukuoka Office Expansion", "Bank Transfer", 1909091, 190909, 2100000, "Pending", "Sasaki", "Pending executive approval."),
                ("DEL-2026-0197", "delivery", "2026-11-21", "2026-11-21", "Watanabe Industries", "Yumi Watanabe", "Ergonomic Chairs Delivery", "Bank Transfer", 440909, 44091, 485000, "Completed", "Takahashi", ""),
                ("INV-2026-0154", "invoice", "2026-11-20", "2026-12-20", "Yamada Trading Co., Ltd.", "Taro Yamada", "Annual Equipment Maintenance", "Bank Transfer", 1436364, 143636, 1580000, "Paid", "Admin", ""),
                ("INV-2026-0153", "invoice", "2026-11-18", "2026-12-18", "Sato Bussan Co., Ltd.", "Hanako Sato", "Executive Desks & Lighting", "Bank Transfer", 1181818, 118182, 1300000, "Unpaid", "Admin", "Reminder scheduled."),
                ("FAX-2026-0089", "fax", "2026-11-17", "2026-11-17", "Suzuki Store", "Saburo Suzuki", "Revised Delivery Schedule", "N/A", 0, 0, 0, "Sent", "Takahashi", "2 pages including cover."),
            ];
            for d in docs {
                conn.execute(
                    "INSERT INTO documents (doc_number, doc_type, issue_date, due_date, company_name, contact_name, subject, payment_method, subtotal, tax_amount, total_amount, status, creator, notes) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14)",
                    params![d.0, d.1, d.2, d.3, d.4, d.5, d.6, d.7, d.8, d.9, d.10, d.11, d.12, d.13],
                )?;
            }
        }

        let user_count: i64 = conn.query_row("SELECT COUNT(*) FROM users", [], |r| r.get(0))?;
        if user_count == 0 {
            let users = [
                ("U001", "admin", "Admin User", "Admin", "Active", "2026-11-27 09:15"),
                ("U002", "sasaki", "Sasaki Taro", "Manager", "Active", "2026-11-27 08:40"),
                ("U003", "takahashi", "Takahashi Hanako", "Staff", "Active", "2026-11-26 17:10"),
                ("U004", "yamamoto", "Yamamoto Kenji", "Staff", "Active", "2026-11-25 16:30"),
                ("U005", "viewer01", "Guest Viewer", "Viewer", "Active", "2026-11-24 11:05"),
            ];
            for u in users {
                conn.execute(
                    "INSERT INTO users (code, username, display_name, role, status, last_login) VALUES (?1,?2,?3,?4,?5,?6)",
                    params![u.0, u.1, u.2, u.3, u.4, u.5],
                )?;
            }
        }

        let imp_count: i64 = conn.query_row("SELECT COUNT(*) FROM imports", [], |r| r.get(0))?;
        if imp_count == 0 {
            let imports = [
                ("2026-11-27 14:25", "Excel Import", "products_batch_001.xlsx", 156, "Success", "Admin"),
                ("2026-11-25 10:15", "Manual Document", "INV-2026-0145.pdf", 1, "Success", "Sasaki"),
                ("2026-11-23 16:40", "CSV Upload", "delivery_notes_batch.csv", 12, "Success", "Admin"),
                ("2026-11-20 11:30", "Excel Import", "customers_update.xlsx", 45, "Partial", "Takahashi"),
            ];
            for i in imports {
                conn.execute(
                    "INSERT INTO imports (imported_at, import_type, file_name, record_count, status, user_name) VALUES (?1,?2,?3,?4,?5,?6)",
                    params![i.0, i.1, i.2, i.3, i.4, i.5],
                )?;
            }
        }

        let set_count: i64 = conn.query_row("SELECT COUNT(*) FROM settings", [], |r| r.get(0))?;
        if set_count == 0 {
            conn.execute(
                "INSERT INTO settings (id, company_name, address, phone, fax, email, website, reg_number, representative, bank_info, prefix_quotation, prefix_invoice, prefix_delivery, prefix_receipt, default_tax_rate, paper_size)
                 VALUES (1, 'Aishah Trading Co., Ltd.', '1-2-3 Chiyoda, Chiyoda-ku, Tokyo 100-0001, Japan', '03-1234-5678', '03-1234-5679', 'info@aishah-trading.jp', 'https://www.aishah-trading.jp', 'T1234567890123', 'Taro Aishah', 'MUFG Bank — Chiyoda Branch\nOrdinary Account: 1234567\nHolder: Aishah Trading Co., Ltd.', 'QUO', 'INV', 'DEL', 'REC', 10, 'A4')",
                [],
            )?;
        }

        Ok(())
    }

    pub fn get_dashboard_stats(&self) -> Result<DashboardStats> {
        let conn = self.conn.lock().unwrap();
        let inv_total: i64 = conn.query_row(
            "SELECT COALESCE(SUM(total_amount), 0) FROM documents WHERE doc_type = 'invoice'",
            [],
            |r| r.get(0),
        )?;
        let unpaid_total: i64 = conn.query_row(
            "SELECT COALESCE(SUM(total_amount), 0) FROM documents WHERE status = 'Unpaid'",
            [],
            |r| r.get(0),
        )?;
        let total_docs: i64 = conn.query_row("SELECT COUNT(*) FROM documents", [], |r| r.get(0))?;
        let total_cust: i64 = conn.query_row("SELECT COUNT(*) FROM customers", [], |r| r.get(0))?;
        let quo_count: i64 = conn.query_row(
            "SELECT COUNT(*) FROM documents WHERE doc_type = 'quotation'",
            [],
            |r| r.get(0),
        )?;
        let del_count: i64 = conn.query_row(
            "SELECT COUNT(*) FROM documents WHERE doc_type = 'delivery'",
            [],
            |r| r.get(0),
        )?;
        let rec_count: i64 = conn.query_row(
            "SELECT COUNT(*) FROM documents WHERE doc_type = 'receipt'",
            [],
            |r| r.get(0),
        )?;
        let prod_count: i64 = conn.query_row("SELECT COUNT(*) FROM products", [], |r| r.get(0))?;

        let paid_cnt: i64 = conn.query_row(
            "SELECT COUNT(*) FROM documents WHERE status IN ('Paid','Completed','Approved','Sent')",
            [],
            |r| r.get(0),
        )?;
        let unpaid_cnt: i64 = conn.query_row(
            "SELECT COUNT(*) FROM documents WHERE status = 'Unpaid'",
            [],
            |r| r.get(0),
        )?;
        let denom = total_docs.max(1);
        let paid_pct = (paid_cnt * 100) / denom;
        let unpaid_pct = (unpaid_cnt * 100) / denom;
        let pending_pct = (100 - paid_pct - unpaid_pct).max(0);

        Ok(DashboardStats {
            monthly_invoice_total: format_yen(inv_total),
            unpaid_total: format_yen(unpaid_total),
            total_documents: total_docs,
            total_customers: total_cust,
            quotation_count: quo_count,
            delivery_count: del_count,
            receipt_count: rec_count,
            product_count: prod_count,
            paid_pct,
            unpaid_pct,
            pending_pct,
        })
    }

    pub fn list_documents(
        &self,
        q: Option<&str>,
        doc_type: Option<&str>,
        status: Option<&str>,
    ) -> Result<Vec<Document>> {
        let conn = self.conn.lock().unwrap();
        let mut sql = String::from(
            "SELECT id, doc_number, doc_type, issue_date, due_date, company_name, contact_name, subject, payment_method, subtotal, tax_amount, total_amount, status, creator, notes FROM documents WHERE 1=1",
        );
        let mut bind_vals: Vec<String> = Vec::new();
        if let Some(search) = q {
            if !search.trim().is_empty() {
                sql.push_str(" AND (doc_number LIKE ? OR company_name LIKE ? OR contact_name LIKE ? OR subject LIKE ?)");
                let pat = format!("%{}%", search.trim());
                bind_vals.push(pat.clone());
                bind_vals.push(pat.clone());
                bind_vals.push(pat.clone());
                bind_vals.push(pat);
            }
        }
        if let Some(dt) = doc_type {
            if !dt.is_empty() && dt != "all" {
                sql.push_str(" AND doc_type = ?");
                bind_vals.push(dt.to_string());
            }
        }
        if let Some(st) = status {
            if !st.is_empty() && st != "all" {
                sql.push_str(" AND status = ?");
                bind_vals.push(st.to_string());
            }
        }
        sql.push_str(" ORDER BY id DESC");

        let mut stmt = conn.prepare(&sql)?;
        let rows = stmt.query_map(rusqlite::params_from_iter(bind_vals.iter()), |r| {
            Ok(Document {
                id: r.get(0)?,
                doc_number: r.get(1)?,
                doc_type: r.get(2)?,
                issue_date: r.get(3)?,
                due_date: r.get(4)?,
                company_name: r.get(5)?,
                contact_name: r.get(6)?,
                subject: r.get(7)?,
                payment_method: r.get(8)?,
                subtotal: r.get(9)?,
                tax_amount: r.get(10)?,
                total_amount: r.get(11)?,
                status: r.get(12)?,
                creator: r.get(13)?,
                notes: r.get(14)?,
            })
        })?;
        let mut items = Vec::new();
        for row in rows {
            items.push(row?);
        }
        Ok(items)
    }

    pub fn create_document(&self, doc: &Document) -> Result<i64> {
        let conn = self.conn.lock().unwrap();
        conn.execute(
            "INSERT INTO documents (doc_number, doc_type, issue_date, due_date, company_name, contact_name, subject, payment_method, subtotal, tax_amount, total_amount, status, creator, notes)
             VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14)",
            params![
                doc.doc_number,
                doc.doc_type,
                doc.issue_date,
                doc.due_date,
                doc.company_name,
                doc.contact_name,
                doc.subject,
                doc.payment_method,
                doc.subtotal,
                doc.tax_amount,
                doc.total_amount,
                doc.status,
                doc.creator,
                doc.notes
            ],
        )?;
        Ok(conn.last_insert_rowid())
    }

    pub fn update_document_status(&self, id: i64, status: &str) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute("UPDATE documents SET status = ?1 WHERE id = ?2", params![status, id])?;
        Ok(())
    }

    pub fn delete_document(&self, id: i64) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute("DELETE FROM documents WHERE id = ?1", params![id])?;
        Ok(())
    }

    pub fn list_customers(&self, q: Option<&str>) -> Result<Vec<Customer>> {
        let conn = self.conn.lock().unwrap();
        let mut sql = String::from(
            "SELECT id, code, company, contact, phone, email, address, payment_terms, status FROM customers WHERE 1=1",
        );
        let mut bind_vals: Vec<String> = Vec::new();
        if let Some(search) = q {
            if !search.trim().is_empty() {
                sql.push_str(" AND (code LIKE ? OR company LIKE ? OR contact LIKE ? OR email LIKE ?)");
                let pat = format!("%{}%", search.trim());
                bind_vals.push(pat.clone());
                bind_vals.push(pat.clone());
                bind_vals.push(pat.clone());
                bind_vals.push(pat);
            }
        }
        sql.push_str(" ORDER BY id DESC");
        let mut stmt = conn.prepare(&sql)?;
        let rows = stmt.query_map(rusqlite::params_from_iter(bind_vals.iter()), |r| {
            Ok(Customer {
                id: r.get(0)?,
                code: r.get(1)?,
                company: r.get(2)?,
                contact: r.get(3)?,
                phone: r.get(4)?,
                email: r.get(5)?,
                address: r.get(6)?,
                payment_terms: r.get(7)?,
                status: r.get(8)?,
            })
        })?;
        let mut items = Vec::new();
        for row in rows {
            items.push(row?);
        }
        Ok(items)
    }

    pub fn create_customer(&self, c: &Customer) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        let next_num: i64 = conn.query_row("SELECT COALESCE(MAX(id), 0) + 1 FROM customers", [], |r| r.get(0))?;
        let code = if c.code.trim().is_empty() {
            format!("C{:03}", next_num)
        } else {
            c.code.clone()
        };
        conn.execute(
            "INSERT INTO customers (code, company, contact, phone, email, address, payment_terms, status) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)",
            params![code, c.company, c.contact, c.phone, c.email, c.address, c.payment_terms, c.status],
        )?;
        Ok(())
    }

    pub fn delete_customer(&self, id: i64) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute("DELETE FROM customers WHERE id = ?1", params![id])?;
        Ok(())
    }

    pub fn list_products(&self, q: Option<&str>) -> Result<Vec<Product>> {
        let conn = self.conn.lock().unwrap();
        let mut sql = String::from(
            "SELECT id, code, barcode, name, brand, category, unit, cost_price, sell_price, tax_rate, stock, status FROM products WHERE 1=1",
        );
        let mut bind_vals: Vec<String> = Vec::new();
        if let Some(search) = q {
            if !search.trim().is_empty() {
                sql.push_str(" AND (code LIKE ? OR name LIKE ? OR brand LIKE ? OR category LIKE ?)");
                let pat = format!("%{}%", search.trim());
                bind_vals.push(pat.clone());
                bind_vals.push(pat.clone());
                bind_vals.push(pat.clone());
                bind_vals.push(pat);
            }
        }
        sql.push_str(" ORDER BY id DESC");
        let mut stmt = conn.prepare(&sql)?;
        let rows = stmt.query_map(rusqlite::params_from_iter(bind_vals.iter()), |r| {
            Ok(Product {
                id: r.get(0)?,
                code: r.get(1)?,
                barcode: r.get(2)?,
                name: r.get(3)?,
                brand: r.get(4)?,
                category: r.get(5)?,
                unit: r.get(6)?,
                cost_price: r.get(7)?,
                sell_price: r.get(8)?,
                tax_rate: r.get(9)?,
                stock: r.get(10)?,
                status: r.get(11)?,
            })
        })?;
        let mut items = Vec::new();
        for row in rows {
            items.push(row?);
        }
        Ok(items)
    }

    pub fn create_product(&self, p: &Product) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        let next_num: i64 = conn.query_row("SELECT COALESCE(MAX(id), 0) + 1 FROM products", [], |r| r.get(0))?;
        let code = if p.code.trim().is_empty() {
            format!("P{:03}", next_num)
        } else {
            p.code.clone()
        };
        conn.execute(
            "INSERT INTO products (code, barcode, name, brand, category, unit, cost_price, sell_price, tax_rate, stock, status) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)",
            params![code, p.barcode, p.name, p.brand, p.category, p.unit, p.cost_price, p.sell_price, p.tax_rate, p.stock, p.status],
        )?;
        Ok(())
    }

    pub fn delete_product(&self, id: i64) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute("DELETE FROM products WHERE id = ?1", params![id])?;
        Ok(())
    }

    pub fn list_users(&self) -> Result<Vec<UserAccount>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT id, code, username, display_name, role, status, last_login FROM users ORDER BY id ASC",
        )?;
        let rows = stmt.query_map([], |r| {
            Ok(UserAccount {
                id: r.get(0)?,
                code: r.get(1)?,
                username: r.get(2)?,
                display_name: r.get(3)?,
                role: r.get(4)?,
                status: r.get(5)?,
                last_login: r.get(6)?,
            })
        })?;
        let mut items = Vec::new();
        for row in rows {
            items.push(row?);
        }
        Ok(items)
    }

    pub fn create_user(&self, u: &UserAccount) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        let next_num: i64 = conn.query_row("SELECT COALESCE(MAX(id), 0) + 1 FROM users", [], |r| r.get(0))?;
        let code = format!("U{:03}", next_num);
        conn.execute(
            "INSERT INTO users (code, username, display_name, role, status, last_login) VALUES (?1,?2,?3,?4,?5,?6)",
            params![code, u.username, u.display_name, u.role, u.status, u.last_login],
        )?;
        Ok(())
    }

    pub fn delete_user(&self, id: i64) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute("DELETE FROM users WHERE id = ?1", params![id])?;
        Ok(())
    }

    pub fn list_imports(&self) -> Result<Vec<ImportRecord>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT id, imported_at, import_type, file_name, record_count, status, user_name FROM imports ORDER BY id DESC",
        )?;
        let rows = stmt.query_map([], |r| {
            Ok(ImportRecord {
                id: r.get(0)?,
                imported_at: r.get(1)?,
                import_type: r.get(2)?,
                file_name: r.get(3)?,
                record_count: r.get(4)?,
                status: r.get(5)?,
                user_name: r.get(6)?,
            })
        })?;
        let mut items = Vec::new();
        for row in rows {
            items.push(row?);
        }
        Ok(items)
    }

    pub fn record_import(&self, import_type: &str, file_name: &str, record_count: i64) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        let now = chrono::Local::now().format("%Y-%m-%d %H:%M").to_string();
        conn.execute(
            "INSERT INTO imports (imported_at, import_type, file_name, record_count, status, user_name) VALUES (?1,?2,?3,?4,'Success','Admin')",
            params![now, import_type, file_name, record_count],
        )?;
        Ok(())
    }

    pub fn get_settings(&self) -> Result<CompanySettings> {
        let conn = self.conn.lock().unwrap();
        conn.query_row(
            "SELECT company_name, address, phone, fax, email, website, reg_number, representative, bank_info, prefix_quotation, prefix_invoice, prefix_delivery, prefix_receipt, default_tax_rate, paper_size FROM settings WHERE id = 1",
            [],
            |r| {
                Ok(CompanySettings {
                    company_name: r.get(0)?,
                    address: r.get(1)?,
                    phone: r.get(2)?,
                    fax: r.get(3)?,
                    email: r.get(4)?,
                    website: r.get(5)?,
                    reg_number: r.get(6)?,
                    representative: r.get(7)?,
                    bank_info: r.get(8)?,
                    prefix_quotation: r.get(9)?,
                    prefix_invoice: r.get(10)?,
                    prefix_delivery: r.get(11)?,
                    prefix_receipt: r.get(12)?,
                    default_tax_rate: r.get(13)?,
                    paper_size: r.get(14)?,
                })
            },
        )
    }

    pub fn save_settings(&self, s: &CompanySettings) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute(
            "UPDATE settings SET company_name=?1, address=?2, phone=?3, fax=?4, email=?5, website=?6, reg_number=?7, representative=?8, bank_info=?9, prefix_quotation=?10, prefix_invoice=?11, prefix_delivery=?12, prefix_receipt=?13, default_tax_rate=?14, paper_size=?15 WHERE id = 1",
            params![
                s.company_name,
                s.address,
                s.phone,
                s.fax,
                s.email,
                s.website,
                s.reg_number,
                s.representative,
                s.bank_info,
                s.prefix_quotation,
                s.prefix_invoice,
                s.prefix_delivery,
                s.prefix_receipt,
                s.default_tax_rate,
                s.paper_size
            ],
        )?;
        Ok(())
    }

    pub fn top_customers(&self) -> Result<Vec<RankedItem>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT company_name, SUM(total_amount) as total, COUNT(*) as cnt FROM documents GROUP BY company_name ORDER BY total DESC LIMIT 5",
        )?;
        let rows: Vec<(String, i64, i64)> = stmt
            .query_map([], |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)))?
            .collect::<Result<Vec<_>>>()?;
        let max_val = rows.first().map(|r| r.1).unwrap_or(1).max(1);
        Ok(rows
            .into_iter()
            .map(|(name, amt, cnt)| RankedItem {
                name,
                amount_formatted: format_yen(amt),
                pct: ((amt * 100) / max_val).clamp(6, 100),
                extra: format!("{} docs", cnt),
            })
            .collect())
    }

    pub fn top_products(&self) -> Result<Vec<RankedItem>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT name, (sell_price * stock) as val, stock, category FROM products ORDER BY val DESC LIMIT 5",
        )?;
        let rows: Vec<(String, i64, i64, String)> = stmt
            .query_map([], |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?, r.get(3)?)))?
            .collect::<Result<Vec<_>>>()?;
        let max_val = rows.first().map(|r| r.1).unwrap_or(1).max(1);
        Ok(rows
            .into_iter()
            .map(|(name, val, stock, cat)| RankedItem {
                name,
                amount_formatted: format_yen(val),
                pct: ((val * 100) / max_val).clamp(6, 100),
                extra: format!("{} · {} pcs", cat, stock),
            })
            .collect())
    }

    pub fn export_csv(&self, kind: &str) -> Result<String> {
        let mut out = String::from("\u{FEFF}"); // UTF-8 BOM for Japanese Excel compatibility
        match kind {
            "customers" => {
                out.push_str("Code,Company,Contact,Phone,Email,Address,Payment Terms,Status\n");
                for c in self.list_customers(None)? {
                    out.push_str(&format!(
                        "\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\"\n",
                        c.code, c.company, c.contact, c.phone, c.email, c.address, c.payment_terms, c.status
                    ));
                }
            }
            "products" => {
                out.push_str("Code,Barcode,Name,Brand,Category,Unit,Cost Price,Sell Price,Tax Rate,Stock,Status\n");
                for p in self.list_products(None)? {
                    out.push_str(&format!(
                        "\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",{},{},{},{},\"{}\"\n",
                        p.code, p.barcode, p.name, p.brand, p.category, p.unit, p.cost_price, p.sell_price, p.tax_rate, p.stock, p.status
                    ));
                }
            }
            "unpaid" => {
                out.push_str("Doc No,Type,Issue Date,Due Date,Company,Contact,Total Amount,Status\n");
                for d in self.list_documents(None, None, Some("Unpaid"))? {
                    out.push_str(&format!(
                        "\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",{},\"{}\"\n",
                        d.doc_number, d.doc_type, d.issue_date, d.due_date, d.company_name, d.contact_name, d.total_amount, d.status
                    ));
                }
            }
            _ => {
                out.push_str("Doc No,Type,Issue Date,Due Date,Company,Contact,Subject,Subtotal,Tax,Total,Status,Creator\n");
                for d in self.list_documents(None, None, None)? {
                    out.push_str(&format!(
                        "\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",\"{}\",{},{},{},\"{}\",\"{}\"\n",
                        d.doc_number, d.doc_type, d.issue_date, d.due_date, d.company_name, d.contact_name, d.subject, d.subtotal, d.tax_amount, d.total_amount, d.status, d.creator
                    ));
                }
            }
        }
        Ok(out)
    }
}
