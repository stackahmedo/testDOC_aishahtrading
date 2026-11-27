mod db;
mod i18n;
mod models;

use askama::Template;
use axum::{
    extract::{Path, Query, State},
    http::{header, HeaderMap, StatusCode},
    response::{Html, IntoResponse, Redirect, Response},
    routing::{get, post},
    Form, Router,
};
use chrono::{Duration, Local};
use db::Database;
use i18n::{tr, Lang, T};
use models::{CompanySettings, Customer, DashboardStats, Document, ImportRecord, Product, RankedItem, UserAccount};
use serde::Deserialize;
use tower_http::services::ServeDir;

#[derive(Clone)]
struct AppState {
    db: Database,
}

fn extract_lang(headers: &HeaderMap) -> Lang {
    if let Some(cookie_hdr) = headers.get(header::COOKIE).and_then(|v| v.to_str().ok()) {
        for part in cookie_hdr.split(';') {
            let trimmed = part.trim();
            if let Some(val) = trimmed.strip_prefix("aishah_lang=") {
                return Lang::from_str_opt(Some(val));
            }
        }
    }
    Lang::En
}

fn today_display(lang: Lang) -> String {
    let now = Local::now();
    if lang.is_ja() {
        now.format("%Y年%m月%d日").to_string()
    } else {
        now.format("%a, %b %d, %Y").to_string()
    }
}

fn render<Tmpl: Template>(tmpl: Tmpl) -> Response {
    match tmpl.render() {
        Ok(html) => Html(html).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            format!("Template render error: {}", e),
        )
            .into_response(),
    }
}

// ── Templates ────────────────────────────────────────────────────────────────

#[derive(Template)]
#[template(path = "login.html")]
struct LoginTmpl {
    t: T,
}

#[derive(Template)]
#[template(path = "dashboard.html")]
struct DashboardTmpl {
    t: T,
    is_ja: bool,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    stats: DashboardStats,
    recent_docs: Vec<Document>,
}

#[derive(Template)]
#[template(path = "document_creation.html")]
struct DocumentCreationTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    today_iso: String,
    due_iso: String,
    suggested_no: String,
    customers: Vec<Customer>,
    products: Vec<Product>,
    settings: CompanySettings,
    saved: bool,
}

#[derive(Template)]
#[template(path = "document_history.html")]
struct DocumentHistoryTmpl {
    t: T,
    is_ja: bool,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    docs: Vec<Document>,
    q: String,
    doc_type: String,
    status: String,
}

#[derive(Template)]
#[template(path = "customers.html")]
struct CustomersTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    customers: Vec<Customer>,
    q: String,
}

#[derive(Template)]
#[template(path = "products.html")]
struct ProductsTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    products: Vec<Product>,
    q: String,
}

#[derive(Template)]
#[template(path = "reports.html")]
struct ReportsTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    stats: DashboardStats,
    top_customers: Vec<RankedItem>,
    top_products: Vec<RankedItem>,
}

#[derive(Template)]
#[template(path = "import.html")]
struct ImportTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    imports: Vec<ImportRecord>,
    imported: bool,
}

#[derive(Template)]
#[template(path = "export.html")]
struct ExportTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
}

#[derive(Template)]
#[template(path = "users.html")]
struct UsersTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    users: Vec<UserAccount>,
}

#[derive(Template)]
#[template(path = "settings.html")]
struct SettingsTmpl {
    t: T,
    page_title: String,
    active_nav: &'static str,
    current_path: &'static str,
    today: String,
    settings: CompanySettings,
    saved: bool,
}

// ── Query & Form Structs ─────────────────────────────────────────────────────

#[derive(Deserialize)]
struct LangQuery {
    next: Option<String>,
}

#[derive(Deserialize)]
struct SavedQuery {
    saved: Option<String>,
}

#[derive(Deserialize)]
struct DocFilterQuery {
    q: Option<String>,
    doc_type: Option<String>,
    status: Option<String>,
}

#[derive(Deserialize)]
struct SearchQuery {
    q: Option<String>,
}

#[derive(Deserialize)]
struct CreateDocForm {
    doc_type: String,
    doc_number: String,
    issue_date: String,
    due_date: Option<String>,
    company_name: String,
    contact_name: Option<String>,
    subject: String,
    payment_method: String,
    subtotal: i64,
    tax_amount: i64,
    total_amount: i64,
    notes: Option<String>,
}

#[derive(Deserialize)]
struct StatusForm {
    status: String,
}

#[derive(Deserialize)]
struct CreateCustomerForm {
    company: String,
    contact: String,
    phone: String,
    email: Option<String>,
    address: String,
    payment_terms: String,
}

#[derive(Deserialize)]
struct CreateProductForm {
    name: String,
    brand: Option<String>,
    category: String,
    unit: String,
    cost_price: i64,
    sell_price: i64,
    tax_rate: i64,
    stock: i64,
}

#[derive(Deserialize)]
struct CreateUserForm {
    username: String,
    display_name: String,
    role: String,
}

#[derive(Deserialize)]
struct RecordImportForm {
    import_type: String,
    file_name: String,
    record_count: i64,
}

#[derive(Deserialize)]
struct SettingsForm {
    company_name: String,
    address: String,
    phone: String,
    fax: String,
    email: String,
    website: String,
    reg_number: String,
    representative: String,
    bank_info: String,
    prefix_quotation: String,
    prefix_invoice: String,
    prefix_delivery: String,
    prefix_receipt: String,
    default_tax_rate: i64,
    paper_size: String,
}

// ── Handlers ─────────────────────────────────────────────────────────────────

async fn switch_lang(Path(code): Path<String>, Query(q): Query<LangQuery>) -> Response {
    let lang = if code == "ja" { "ja" } else { "en" };
    let next = q
        .next
        .filter(|s| s.starts_with('/'))
        .unwrap_or_else(|| "/dashboard".to_string());
    let mut headers = HeaderMap::new();
    headers.insert(
        header::SET_COOKIE,
        format!("aishah_lang={}; Path=/; Max-Age=31536000; SameSite=Lax", lang)
            .parse()
            .unwrap(),
    );
    (headers, Redirect::to(&next)).into_response()
}

async fn login_page(headers: HeaderMap) -> Response {
    let lang = extract_lang(&headers);
    render(LoginTmpl { t: tr(lang) })
}

async fn login_submit() -> Redirect {
    Redirect::to("/dashboard")
}

async fn dashboard_page(State(state): State<AppState>, headers: HeaderMap) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let stats = state.db.get_dashboard_stats().unwrap();
    let mut recent_docs = state.db.list_documents(None, None, None).unwrap_or_default();
    recent_docs.truncate(6);
    render(DashboardTmpl {
        page_title: t.nav_dashboard.to_string(),
        t,
        is_ja: lang.is_ja(),
        active_nav: "dashboard",
        current_path: "/dashboard",
        today: today_display(lang),
        stats,
        recent_docs,
    })
}

async fn document_creation_page(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(q): Query<SavedQuery>,
) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let now = Local::now();
    let today_iso = now.format("%Y-%m-%d").to_string();
    let due_iso = (now + Duration::days(30)).format("%Y-%m-%d").to_string();
    let settings = state.db.get_settings().unwrap();
    let count = state.db.list_documents(None, None, None).map(|v| v.len()).unwrap_or(0) + 1;
    let suggested_no = format!("{}-{}-{:04}", settings.prefix_quotation, now.format("%Y"), count);
    let customers = state.db.list_customers(None).unwrap_or_default();
    let products = state.db.list_products(None).unwrap_or_default();

    render(DocumentCreationTmpl {
        page_title: t.nav_create.to_string(),
        t,
        active_nav: "document-creation",
        current_path: "/document-creation",
        today: today_display(lang),
        today_iso,
        due_iso,
        suggested_no,
        customers,
        products,
        settings,
        saved: q.saved.is_some(),
    })
}

async fn create_document_submit(
    State(state): State<AppState>,
    Form(form): Form<CreateDocForm>,
) -> Redirect {
    let status = match form.doc_type.as_str() {
        "invoice" => "Unpaid",
        "quotation" => "Pending",
        "receipt" => "Paid",
        "fax" => "Sent",
        _ => "Completed",
    };
    let doc = Document {
        id: 0,
        doc_number: form.doc_number,
        doc_type: form.doc_type,
        issue_date: form.issue_date,
        due_date: form.due_date.unwrap_or_default(),
        company_name: form.company_name,
        contact_name: form.contact_name.unwrap_or_default(),
        subject: form.subject,
        payment_method: form.payment_method,
        subtotal: form.subtotal,
        tax_amount: form.tax_amount,
        total_amount: form.total_amount,
        status: status.to_string(),
        creator: "Admin".to_string(),
        notes: form.notes.unwrap_or_default(),
    };
    let _ = state.db.create_document(&doc);
    Redirect::to("/document-creation?saved=1")
}

async fn document_history_page(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(filter): Query<DocFilterQuery>,
) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let q_val = filter.q.unwrap_or_default();
    let dt_val = filter.doc_type.unwrap_or_else(|| "all".to_string());
    let st_val = filter.status.unwrap_or_else(|| "all".to_string());
    let docs = state
        .db
        .list_documents(Some(&q_val), Some(&dt_val), Some(&st_val))
        .unwrap_or_default();

    render(DocumentHistoryTmpl {
        page_title: t.nav_history.to_string(),
        t,
        is_ja: lang.is_ja(),
        active_nav: "document-history",
        current_path: "/document-history",
        today: today_display(lang),
        docs,
        q: q_val,
        doc_type: dt_val,
        status: st_val,
    })
}

async fn update_doc_status(
    State(state): State<AppState>,
    Path(id): Path<i64>,
    Form(form): Form<StatusForm>,
) -> Redirect {
    let _ = state.db.update_document_status(id, &form.status);
    Redirect::to("/document-history")
}

async fn delete_doc(State(state): State<AppState>, Path(id): Path<i64>) -> Redirect {
    let _ = state.db.delete_document(id);
    Redirect::to("/document-history")
}

async fn customers_page(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(q): Query<SearchQuery>,
) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let q_val = q.q.unwrap_or_default();
    let customers = state.db.list_customers(Some(&q_val)).unwrap_or_default();
    render(CustomersTmpl {
        page_title: t.nav_customers.to_string(),
        t,
        active_nav: "customer-management",
        current_path: "/customer-management",
        today: today_display(lang),
        customers,
        q: q_val,
    })
}

async fn create_customer(
    State(state): State<AppState>,
    Form(form): Form<CreateCustomerForm>,
) -> Redirect {
    let c = Customer {
        id: 0,
        code: String::new(),
        company: form.company,
        contact: form.contact,
        phone: form.phone,
        email: form.email.unwrap_or_default(),
        address: form.address,
        payment_terms: form.payment_terms,
        status: "Active".to_string(),
    };
    let _ = state.db.create_customer(&c);
    Redirect::to("/customer-management")
}

async fn delete_customer(State(state): State<AppState>, Path(id): Path<i64>) -> Redirect {
    let _ = state.db.delete_customer(id);
    Redirect::to("/customer-management")
}

async fn products_page(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(q): Query<SearchQuery>,
) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let q_val = q.q.unwrap_or_default();
    let products = state.db.list_products(Some(&q_val)).unwrap_or_default();
    render(ProductsTmpl {
        page_title: t.nav_products.to_string(),
        t,
        active_nav: "product-management",
        current_path: "/product-management",
        today: today_display(lang),
        products,
        q: q_val,
    })
}

async fn create_product(
    State(state): State<AppState>,
    Form(form): Form<CreateProductForm>,
) -> Redirect {
    let p = Product {
        id: 0,
        code: String::new(),
        barcode: format!("49012345{:05}", Local::now().timestamp() % 100000),
        name: form.name,
        brand: form.brand.unwrap_or_else(|| "Generic".to_string()),
        category: form.category,
        unit: form.unit,
        cost_price: form.cost_price,
        sell_price: form.sell_price,
        tax_rate: form.tax_rate,
        stock: form.stock,
        status: "Active".to_string(),
    };
    let _ = state.db.create_product(&p);
    Redirect::to("/product-management")
}

async fn delete_product(State(state): State<AppState>, Path(id): Path<i64>) -> Redirect {
    let _ = state.db.delete_product(id);
    Redirect::to("/product-management")
}

async fn reports_page(State(state): State<AppState>, headers: HeaderMap) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let stats = state.db.get_dashboard_stats().unwrap();
    let top_customers = state.db.top_customers().unwrap_or_default();
    let top_products = state.db.top_products().unwrap_or_default();
    render(ReportsTmpl {
        page_title: t.nav_reports.to_string(),
        t,
        active_nav: "report",
        current_path: "/report",
        today: today_display(lang),
        stats,
        top_customers,
        top_products,
    })
}

async fn import_page(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(q): Query<SavedQuery>,
) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let imports = state.db.list_imports().unwrap_or_default();
    render(ImportTmpl {
        page_title: t.nav_import.to_string(),
        t,
        active_nav: "import",
        current_path: "/import",
        today: today_display(lang),
        imports,
        imported: q.saved.is_some(),
    })
}

async fn record_import(
    State(state): State<AppState>,
    Form(form): Form<RecordImportForm>,
) -> Redirect {
    let _ = state
        .db
        .record_import(&form.import_type, &form.file_name, form.record_count);
    Redirect::to("/import?saved=1")
}

async fn export_page(headers: HeaderMap) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    render(ExportTmpl {
        page_title: t.nav_export.to_string(),
        t,
        active_nav: "export",
        current_path: "/export",
        today: today_display(lang),
    })
}

async fn export_download(State(state): State<AppState>, Path(kind): Path<String>) -> Response {
    let csv = state.db.export_csv(&kind).unwrap_or_default();
    let filename = match kind.as_str() {
        "customers" => "customers.csv",
        "products" => "products.csv",
        "unpaid" => "unpaid_invoices.csv",
        _ => "documents.csv",
    };
    let mut headers = HeaderMap::new();
    headers.insert(
        header::CONTENT_TYPE,
        "text/csv; charset=utf-8".parse().unwrap(),
    );
    headers.insert(
        header::CONTENT_DISPOSITION,
        format!("attachment; filename=\"{}\"", filename)
            .parse()
            .unwrap(),
    );
    (headers, csv).into_response()
}

async fn users_page(State(state): State<AppState>, headers: HeaderMap) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let users = state.db.list_users().unwrap_or_default();
    render(UsersTmpl {
        page_title: t.nav_users.to_string(),
        t,
        active_nav: "user-management",
        current_path: "/user-management",
        today: today_display(lang),
        users,
    })
}

async fn create_user(
    State(state): State<AppState>,
    Form(form): Form<CreateUserForm>,
) -> Redirect {
    let u = UserAccount {
        id: 0,
        code: String::new(),
        username: form.username,
        display_name: form.display_name,
        role: form.role,
        status: "Active".to_string(),
        last_login: Local::now().format("%Y-%m-%d %H:%M").to_string(),
    };
    let _ = state.db.create_user(&u);
    Redirect::to("/user-management")
}

async fn delete_user(State(state): State<AppState>, Path(id): Path<i64>) -> Redirect {
    let _ = state.db.delete_user(id);
    Redirect::to("/user-management")
}

async fn settings_page(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(q): Query<SavedQuery>,
) -> Response {
    let lang = extract_lang(&headers);
    let t = tr(lang);
    let settings = state.db.get_settings().unwrap();
    render(SettingsTmpl {
        page_title: t.nav_settings.to_string(),
        t,
        active_nav: "settings",
        current_path: "/settings",
        today: today_display(lang),
        settings,
        saved: q.saved.is_some(),
    })
}

async fn save_settings(
    State(state): State<AppState>,
    Form(form): Form<SettingsForm>,
) -> Redirect {
    let s = CompanySettings {
        company_name: form.company_name,
        address: form.address,
        phone: form.phone,
        fax: form.fax,
        email: form.email,
        website: form.website,
        reg_number: form.reg_number,
        representative: form.representative,
        bank_info: form.bank_info,
        prefix_quotation: form.prefix_quotation,
        prefix_invoice: form.prefix_invoice,
        prefix_delivery: form.prefix_delivery,
        prefix_receipt: form.prefix_receipt,
        default_tax_rate: form.default_tax_rate,
        paper_size: form.paper_size,
    };
    let _ = state.db.save_settings(&s);
    Redirect::to("/settings?saved=1")
}

#[tokio::main]
async fn main() {
    let db = Database::open("aishah_trading.db").expect("Failed to open SQLite database");
    let state = AppState { db };

    let app = Router::new()
        .route("/", get(dashboard_page))
        .route("/dashboard", get(dashboard_page))
        .route("/login", get(login_page).post(login_submit))
        .route("/lang/{code}", get(switch_lang))
        .route(
            "/document-creation",
            get(document_creation_page).post(create_document_submit),
        )
        .route("/document-history", get(document_history_page))
        .route("/documents/{id}/status", post(update_doc_status))
        .route("/documents/{id}/delete", post(delete_doc))
        .route("/customer-management", get(customers_page))
        .route("/customers", post(create_customer))
        .route("/customers/{id}/delete", post(delete_customer))
        .route("/product-management", get(products_page))
        .route("/products", post(create_product))
        .route("/products/{id}/delete", post(delete_product))
        .route("/report", get(reports_page))
        .route("/import", get(import_page).post(record_import))
        .route("/export", get(export_page))
        .route("/export/download/{kind}", get(export_download))
        .route("/user-management", get(users_page))
        .route("/users", post(create_user))
        .route("/users/{id}/delete", post(delete_user))
        .route("/settings", get(settings_page).post(save_settings))
        .nest_service("/static", ServeDir::new("static"))
        .with_state(state);

    let addr = "127.0.0.1:3000";
    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("Failed to bind port 3000");
    println!("Aishah Trading Automation (Pure Rust) listening on http://{}", addr);
    axum::serve(listener, app).await.unwrap();
}
