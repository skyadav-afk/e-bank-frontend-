# 💳 E-Bank Frontend (Angular)

This is the frontend for the **E-Bank Management System**, a modern e-banking application built with **Angular**. It connects to a Spring Boot REST API backend to provide comprehensive customer and account management features.

> ⚠️ This frontend is a **Work In Progress**. Features like the **Insights dashboard (charts/analytics)** and **Authentication** are still being developed.

---

## 🔗 Backend Repository

👉 [e-bank-backend-springboot (Spring Boot API)](https://github.com/YOUHAD08/e-bank-backend-springboot.git)

Make sure to run the backend first before launching the frontend.

---

## 📁 Project Structure

![E-Bank Frontend Demo](e-bank-frontend/src/assets/project-structure.png)

---

## 🚀 Features

### ✅ Implemented

- **Customer Management**
  - View, add, update (via modal), and delete customers

- **Account Management**
  - List all accounts
  - View paginated operations
  - Perform debit, credit, and transfer operations
  - View accounts by customer

- **UI/UX Enhancements**
  - Modern UI with sidebar navigation (`NavbarComponent`)
  - Bootstrap + FontAwesome styling
  - Modal-based editing (instead of full routing)

- **Backend Connectivity**
  - Environment-based base URL from `environment.ts`

---

## 🔄 Work In Progress

- **📊 Insights Page (`InsightsComponent`)**
  - Will display charts and analytics (bar, pie, line)

- **🔐 Authentication**
  - Login, session handling, JWT token management (planned)

---

## 🌐 Routing

| Route                     | Component                  | Description                                 |
|---------------------------|----------------------------|---------------------------------------------|
| `/`                       | `HomeComponent`            | Landing page                                |
| `/customers`              | `CustomersComponent`       | List of customers                           |
| `/new-customer`           | `NewCustomerComponent`     | Add new customer                            |
| `modal popup (no route)`  | `UpdateCustomerComponent`  | Edit customer (in-place modal)              |
| `/accounts`               | `AccountsComponent`        | View all accounts and operations            |
| `/customer-accounts/:id`  | `CustomerAccountsComponent`| Accounts for a specific customer            |
| `/insights`               | `InsightsComponent`        | (WIP) Charts and data visualizations        |

---

## 📦 Models

Located in `model/`, includes:

- `CustomerModel`, `AccountModel`, `OperationModel`, `AccountDetails`, `AccountOperation`
- Enums: `CustomerName`, `Type`, `Description`

---

## 🧱 Tech Stack

| Layer        | Technology                     |
|--------------|--------------------------------|
| Frontend     | Angular                        |
| Backend      | Spring Boot (REST API)         |
| UI Framework | Bootstrap, FontAwesome         |
| Charts       | *(Planned)* Chart.js / ng2-charts |
| HTTP Client  | Angular `HttpClient`           |

---

## 🛠️ Setup

### Prerequisites

- Node.js v18+
- Angular CLI (`npm install -g @angular/cli`)

### Run Frontend

```bash
  # Clone frontend
  git clone https://github.com/YOUHAD08/e-bank-frontend.git
  cd e-bank-frontend
  
  # Install dependencies
  npm install
  
  # Start the dev server
  ng serve
  ```
---

## ⚙️ Environment Configuration

File: `src/environments/environment.ts`

```bash
  export const environment = {
    production: false,
    backendHost: "http://localhost:8085"
  };
  ```
Make sure the backend is running on the same port (8085) or update the host accordingly.

---

## 📽️ Project Overview
![E-Bank Frontend Demo](e-bank-frontend/src/assets/e-bank-demo.gif)

---
## 👨‍💻 Author

YOUHAD Ayoub
GitHub: @YOUHAD08
