Update the frontend design for “Aishah Trading Office Automation”.

Important correction:
The software UI should be in English only.
Do not make the UI bilingual.
Do not add a Japanese/English language switcher.

The generated business documents must remain Japanese standard documents.

This is not a POS system.
Do not design a cashier, barcode checkout, or retail register screen.

Design a responsive English-language office automation web app for creating, managing, searching, printing, and exporting Japanese business documents.

UI language:
English only.

Document language:
Japanese only.

The system manages these Japanese documents:

* 見積書
* 請求書
* 納品書
* 領収書
* FAX送信票

In the English UI, show document names like this:

* Quotation / 見積書
* Invoice / 請求書
* Delivery Note / 納品書
* Receipt / 領収書
* Fax Cover Sheet / FAX送信票

Main design style:

* Modern business SaaS dashboard
* Clean Japanese corporate office software feeling
* Blue, white, and light gray color palette
* Professional and simple
* Desktop-first but fully responsive
* No logo required
* No POS layout
* No cashier screen

Responsive frames:

* Desktop: 1440 × 1024
* Tablet: 834 × 1194
* Mobile: 390 × 844

Navigation labels in English:

* Dashboard
* Create Document
* Document History
* Customer Management
* Product Management
* Import
* Export
* Reports
* User Management
* Settings

Layout:
Desktop:

* Fixed left sidebar
* Top header
* Main content area
* User profile and role on top right
* Large tables and A4 PDF preview

Tablet:

* Collapsible sidebar
* 2-column cards
* Scrollable tables
* Stacked form sections
* PDF preview below form

Mobile:

* Hamburger menu or bottom navigation
* Single-column cards
* Step-by-step document creation
* Filter drawer
* Mobile card lists instead of wide tables
* Sticky bottom action bar
* Full-screen PDF preview modal

Screen 1: Login
UI labels:

* Username
* Password
* Login

Show app name:
Aishah Trading Office Automation

Screen 2: Dashboard
Summary cards:

* Documents Created Today
* Monthly Invoice Total
* Unpaid Invoices
* Quotations
* Delivery Notes
* Receipts
* Registered Customers
* Registered Products

Charts:

* Monthly Invoice Total
* Document Creation Count
* Unpaid Status

Screen 3: Create Document
Title:
Create Document

Document type selector:

* Quotation / 見積書
* Invoice / 請求書
* Delivery Note / 納品書
* Receipt / 領収書
* Fax Cover Sheet / FAX送信票

Form sections:

* Basic Information
* Recipient Information
* Line Items
* Amount Calculation
* Notes
* PDF Preview

Fields:

* Document No.
* Issue Date
* Valid Until
* Payment Due Date
* Delivery Date
* Company Name
* Customer Name
* Person in Charge
* Subject
* Payment Method
* Notes

Desktop line item table with 15 rows:

* No.
* Product Code
* Product Name
* Quantity
* Unit
* Unit Price
* Tax Rate
* Tax Amount
* Subtotal
* Total

Mobile line item design:
Use item cards instead of wide table:

* Product Name
* Quantity
* Unit Price
* Tax Rate
* Total
* Edit
* Delete

Action buttons:

* Save Draft
* Generate PDF
* Print
* Export Excel
* Clear

Sticky mobile actions:

* Save
* Generate PDF
* Print

Important:
The A4 PDF preview should display the actual Japanese document style.
Inside the PDF preview, document titles must remain Japanese:

* 見積書
* 請求書
* 納品書
* 領収書
* FAX送信票

PDF footer preview must show:
Generated: YYYY-MM-DD | HH:MM | By: User Name

Screen 4: Document History
Title:
Document History

Search filters:

* Company Name
* Customer Name
* Document No.
* Document Type
* Issue Date From
* Issue Date To
* Payment Status
* Created By

Table columns:

* Issue Date
* Document Type
* Document No.
* Company Name
* Customer Name
* Amount
* Payment Status
* Created By
* Actions

Actions:

* View
* Edit
* PDF
* Excel
* Duplicate
* Cancel

Mobile document cards:

* Document No.
* Document Type
* Company Name
* Amount
* Payment Status
* Created By
* PDF button
* Details button

Screen 5: Customer Management
Title:
Customer Management

Table columns:

* Customer ID
* Company Name
* Contact Person
* Phone
* Email
* Address
* Payment Terms
* Status

Mobile:
Use customer cards with:

* Details
* Edit
* Create Document

Screen 6: Product Management
Title:
Product Management

Columns:

* Product Code
* Barcode
* Product Name
* Brand
* Category
* Unit
* Cost Price
* Selling Price
* Tax Rate
* Stock Quantity
* Status

Actions:

* Add New
* Import Excel
* Export Excel
* Edit
* Disable

Screen 7: Import
Title:
Import

Import cards:

* Import from Excel
* Register Manual Document
* Upload PDF/Image
* Import History

Manual document import fields:

* Document Type
* Original Document No.
* Issue Date
* Company Name
* Customer Name
* Amount
* Payment Status
* Original File
* Notes

Screen 8: Export
Title:
Export

Export options:

* All Document Data
* By Company
* By Month
* Unpaid Invoices
* Tax Report
* Sales by Product
* Customer History

Buttons:

* Export Excel
* Export CSV
* Export PDF

Screen 9: User Management
Admin-only screen.

Title:
User Management

Fields:

* User ID
* Username
* Display Name
* Role
* Status
* Last Login

Create user modal:

* Username
* Display Name
* Password
* Role
* Active / Inactive

Roles:

* Admin
* Manager
* Staff
* Viewer

Screen 10: Settings
Title:
Settings

Sections:

* Company Information
* Document Number Settings
* Tax Settings
* PDF Settings
* Excel Settings
* Backup Settings

Company fields:

* Company Name
* Address
* Phone Number
* Fax
* Email
* Registration Number
* Bank Information
* Stamp Settings

Design system:
Create reusable components:

* Sidebar
* Top Header
* Dashboard Card
* Form Field
* Select Box
* Data Table
* Search Filter
* Modal
* Toast Notification
* Status Badge
* Primary Button
* Secondary Button
* Danger Button
* Mobile Document Card
* A4 PDF Preview Card
* Sticky Action Bar

Status badges:

* Paid: green
* Unpaid: red
* Partially Paid: orange
* Draft: gray
* Issued: blue
* Cancelled: dark gray

Color palette:

* Primary Blue: #0B4EA2
* Dark Blue: #083B7A
* Light Blue: #EAF2FF
* Background: #F5F7FA
* White: #FFFFFF
* Border: #D9DEE7
* Text: #1A1A1A
* Success Green: #16A34A
* Warning Orange: #F59E0B
* Danger Red: #DC2626

Typography:
Use English UI typography:

* Inter for UI
* Noto Sans JP inside Japanese document preview

Spacing:

* Desktop card padding: 24px
* Tablet card padding: 20px
* Mobile card padding: 16px
* Button minimum height: 44px
* Form field minimum height: 44px
* Table row height: 44px

Final goal:
Create a responsive English-language office automation web app UI for Aishah Trading. The interface should be English only, but all generated A4 business documents should remain in Japanese standard format.
