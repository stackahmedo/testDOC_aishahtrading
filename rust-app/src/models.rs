use serde::{Deserialize, Serialize};

pub fn format_yen(amount: i64) -> String {
    let neg = amount < 0;
    let digits = amount.abs().to_string();
    let mut out = String::with_capacity(digits.len() + digits.len() / 3 + 2);
    let len = digits.len();
    for (i, ch) in digits.chars().enumerate() {
        if i > 0 && (len - i) % 3 == 0 {
            out.push(',');
        }
        out.push(ch);
    }
    if neg {
        format!("-¥{}", out)
    } else {
        format!("¥{}", out)
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Document {
    pub id: i64,
    pub doc_number: String,
    pub doc_type: String, // quotation, invoice, delivery, receipt, fax
    pub issue_date: String,
    pub due_date: String,
    pub company_name: String,
    pub contact_name: String,
    pub subject: String,
    pub payment_method: String,
    pub subtotal: i64,
    pub tax_amount: i64,
    pub total_amount: i64,
    pub status: String, // Paid, Unpaid, Pending, Approved, Completed, Sent
    pub creator: String,
    pub notes: String,
}

impl Document {
    pub fn total_formatted(&self) -> String {
        if self.total_amount == 0 && self.doc_type == "fax" {
            "-".to_string()
        } else {
            format_yen(self.total_amount)
        }
    }

    pub fn type_label(&self, ja: &bool) -> &'static str {
        match (self.doc_type.as_str(), *ja) {
            ("quotation", true) => "見積書",
            ("quotation", false) => "Quotation",
            ("invoice", true) => "請求書",
            ("invoice", false) => "Invoice",
            ("delivery", true) => "納品書",
            ("delivery", false) => "Delivery Note",
            ("receipt", true) => "領収書",
            ("receipt", false) => "Receipt",
            ("fax", true) => "FAX送信票",
            ("fax", false) => "Fax Cover Sheet",
            _ => "Document",
        }
    }

    pub fn type_badge_class(&self) -> &'static str {
        match self.doc_type.as_str() {
            "quotation" => "badge-brand",
            "invoice" => "badge-info",
            "delivery" => "badge-warning",
            "receipt" => "badge-success",
            _ => "badge-neutral",
        }
    }

    pub fn status_badge_class(&self) -> &'static str {
        match self.status.as_str() {
            "Paid" | "Completed" | "Approved" | "Sent" => "badge-success",
            "Unpaid" => "badge-danger",
            "Pending" => "badge-warning",
            _ => "badge-neutral",
        }
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Customer {
    pub id: i64,
    pub code: String,
    pub company: String,
    pub contact: String,
    pub phone: String,
    pub email: String,
    pub address: String,
    pub payment_terms: String,
    pub status: String,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Product {
    pub id: i64,
    pub code: String,
    pub barcode: String,
    pub name: String,
    pub brand: String,
    pub category: String,
    pub unit: String,
    pub cost_price: i64,
    pub sell_price: i64,
    pub tax_rate: i64,
    pub stock: i64,
    pub status: String,
}

impl Product {
    pub fn cost_formatted(&self) -> String {
        format_yen(self.cost_price)
    }
    pub fn sell_formatted(&self) -> String {
        format_yen(self.sell_price)
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct UserAccount {
    pub id: i64,
    pub code: String,
    pub username: String,
    pub display_name: String,
    pub role: String,
    pub status: String,
    pub last_login: String,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct ImportRecord {
    pub id: i64,
    pub imported_at: String,
    pub import_type: String,
    pub file_name: String,
    pub record_count: i64,
    pub status: String,
    pub user_name: String,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct CompanySettings {
    pub company_name: String,
    pub address: String,
    pub phone: String,
    pub fax: String,
    pub email: String,
    pub website: String,
    pub reg_number: String,
    pub representative: String,
    pub bank_info: String,
    pub prefix_quotation: String,
    pub prefix_invoice: String,
    pub prefix_delivery: String,
    pub prefix_receipt: String,
    pub default_tax_rate: i64,
    pub paper_size: String,
}

#[derive(Clone, Debug)]
pub struct DashboardStats {
    pub monthly_invoice_total: String,
    pub unpaid_total: String,
    pub total_documents: i64,
    pub total_customers: i64,
    pub quotation_count: i64,
    pub delivery_count: i64,
    pub receipt_count: i64,
    pub product_count: i64,
    pub paid_pct: i64,
    pub unpaid_pct: i64,
    pub pending_pct: i64,
}

#[derive(Clone, Debug)]
pub struct RankedItem {
    pub name: String,
    pub amount_formatted: String,
    pub pct: i64,
    pub extra: String,
}
