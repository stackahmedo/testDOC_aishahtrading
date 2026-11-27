Update the responsive design for “Aishah Trading Office Automation” to support both Japanese and English languages.

Important:
This is not a POS system.
This is a Japanese office automation system for creating and managing business documents.

Add bilingual language support:
- Japanese
- English

Add a language switcher in the top header:
- 日本語
- English

The user should be able to change the full interface language from Japanese to English.

Language switcher placement:
Desktop:
- Top right header near user profile

Tablet:
- Inside top header dropdown

Mobile:
- Inside hamburger menu or settings page

When Japanese is selected, show Japanese labels.
When English is selected, show English labels.

Do not mix languages randomly. Use one active language at a time.

However, document titles can optionally show bilingual format:
- 見積書 / Quotation
- 請求書 / Invoice
- 納品書 / Delivery Note
- 領収書 / Receipt
- FAX送信票 / Fax Cover Sheet

Main menu Japanese / English:

ホーム = Home
書類作成 = Create Document
書類履歴 = Document History
顧客管理 = Customer Management
商品管理 = Product Management
インポート = Import
エクスポート = Export
レポート = Reports
ユーザー管理 = User Management
設定 = Settings

Document types:

見積書 = Quotation
請求書 = Invoice
納品書 = Delivery Note
領収書 = Receipt
FAX送信票 = Fax Cover Sheet

Login screen labels:

ユーザー名 = Username
パスワード = Password
ログイン = Login

Dashboard cards Japanese / English:

今日の作成書類 = Documents Created Today
今月の請求額 = Monthly Invoice Total
未払い請求 = Unpaid Invoices
見積書件数 = Quotations
納品書件数 = Delivery Notes
領収書件数 = Receipts
登録顧客数 = Registered Customers
登録商品数 = Registered Products

Document creation fields Japanese / English:

基本情報 = Basic Information
宛先情報 = Recipient Information
明細入力 = Line Items
金額計算 = Amount Calculation
備考 = Notes
PDFプレビュー = PDF Preview

書類番号 = Document No.
発行日 = Issue Date
有効期限 = Valid Until
支払期限 = Payment Due Date
納品日 = Delivery Date
会社名 = Company Name
顧客名 = Customer Name
担当者 = Person in Charge
件名 = Subject
支払方法 = Payment Method

Item table Japanese / English:

No. = No.
商品コード = Product Code
商品名 = Product Name
数量 = Quantity
単位 = Unit
単価 = Unit Price
税率 = Tax Rate
税額 = Tax Amount
小計 = Subtotal
合計 = Total

Buttons Japanese / English:

下書き保存 = Save Draft
PDF生成 = Generate PDF
印刷 = Print
Excel出力 = Export Excel
クリア = Clear
表示 = View
編集 = Edit
複製 = Duplicate
キャンセル = Cancel
削除 = Delete
保存 = Save
検索 = Search
リセット = Reset

Document history labels Japanese / English:

書類履歴 = Document History
会社名 = Company Name
顧客名 = Customer Name
書類番号 = Document No.
書類種類 = Document Type
発行日 From = Issue Date From
発行日 To = Issue Date To
支払状況 = Payment Status
作成者 = Created By
操作 = Actions
金額 = Amount

Payment status Japanese / English:

支払済み = Paid
未払い = Unpaid
一部入金 = Partially Paid
期限超過 = Overdue

Document status Japanese / English:

下書き = Draft
発行済み = Issued
送信済み = Sent
キャンセル = Cancelled
無効 = Void

User roles Japanese / English:

管理者 = Admin
マネージャー = Manager
スタッフ = Staff
閲覧のみ = Viewer

User management labels Japanese / English:

ユーザーID = User ID
ユーザー名 = Username
表示名 = Display Name
権限 = Role
ステータス = Status
最終ログイン = Last Login
有効 = Active
無効 = Inactive

Import labels Japanese / English:

Excelからインポート = Import from Excel
手作り書類の登録 = Register Manual Document
PDF/画像アップロード = Upload PDF/Image
インポート履歴 = Import History
元書類番号 = Original Document No.
原本ファイル = Original File

Export labels Japanese / English:

全書類データ = All Document Data
会社別 = By Company
月別 = By Month
未払い請求書 = Unpaid Invoices
税務レポート = Tax Report
商品別売上 = Sales by Product
顧客別履歴 = Customer History
CSV出力 = Export CSV
PDF出力 = Export PDF

Settings labels Japanese / English:

会社情報 = Company Information
書類番号設定 = Document Number Settings
税率設定 = Tax Settings
PDF設定 = PDF Settings
Excel設定 = Excel Settings
バックアップ設定 = Backup Settings
住所 = Address
電話番号 = Phone Number
FAX = Fax
メール = Email
登録番号 = Registration Number
銀行情報 = Bank Information
印影設定 = Stamp Settings

Responsive behavior for language:
- English labels may be longer than Japanese, so buttons and tables must support longer text.
- Use flexible-width buttons.
- Avoid fixed narrow columns.
- Allow table headers to wrap if needed.
- On mobile, use cards instead of wide tables.
- On mobile, use short English labels where needed.

Design language toggle states:
- Active language should be clearly highlighted.
- Example:
  日本語 | English
- Active Japanese: 日本語 highlighted
- Active English: English highlighted

Add a settings page language section:

Section title:
Language / 言語

Options:
- 日本語
- English

Add a small note:
“Changing language updates the interface only. Generated document language can be selected separately.”

Add document language option inside document creation screen:
Document Language:
- Japanese
- English
- Bilingual

If Japanese:
Document PDF titles:
- 見積書
- 請求書
- 納品書
- 領収書
- FAX送信票

If English:
Document PDF titles:
- Quotation
- Invoice
- Delivery Note
- Receipt
- Fax Cover Sheet

If Bilingual:
Document PDF titles:
- 見積書 / Quotation
- 請求書 / Invoice
- 納品書 / Delivery Note
- 領収書 / Receipt
- FAX送信票 / Fax Cover Sheet

Create desktop, tablet, and mobile frames showing both:
1. Japanese interface version
2. English interface version

Keep the same layout and design system across both languages.

Final goal:
Create a professional bilingual Japanese-English office automation web app for Aishah Trading, where staff can switch the interface language, generate A4 business documents, search records, export Excel, manage customers/products, and track who generated each document.