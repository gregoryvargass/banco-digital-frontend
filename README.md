# Banco Digital Frontend

Frontend demo for the Banco Digital project, built with Next.js, TypeScript, and Tailwind CSS.

This application was created as a visual client for the Banco Digital backend technical assessment. It provides a simple internet banking-style interface to interact with the GraphQL API.

---

## Overview

This frontend demonstrates the main banking flows visually:

* customer creation
* account creation
* deposits
* withdrawals
* transfers
* exchange rate management
* transaction monitoring

It is intended as a demo layer on top of the backend API.

---

## Tech Stack

* Next.js
* TypeScript
* Tailwind CSS
* GraphQL via `fetch`

---

## Features

* Dashboard overview
* Customers page
* Accounts page
* Transactions page
* Exchange rates page
* Connected to the backend GraphQL API

---

## Backend Repository

This frontend consumes the Banco Digital backend API.

Backend repository:
(https://github.com/gregoryvargass/banco-digital-backend)

---

## Project Structure

```txt
src/
  app/
    page.tsx
    customers/page.tsx
    accounts/page.tsx
    transactions/page.tsx
    exchange-rates/page.tsx

  components/
    layout/
      sidebar.tsx
      topbar.tsx
      dashboard-shell.tsx
    ui/
      card.tsx
      section-title.tsx

  lib/
    graphql.ts
    types.ts
```

---

## Requirements

* Node.js 20+
* npm
* Banco Digital backend running locally or deployed

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3000/graphql
```

If your backend is deployed, replace the value with the deployed GraphQL URL.

---

## Installation

```bash
npm install
```

---

## Start the Application

```bash
npm run dev
```

---

## Frontend URL

```txt
http://localhost:3001
```

If port 3000 is already in use, Next.js may automatically use 3001.

---

## Pages

### Dashboard

Displays a quick overview of:

* total customers
* total accounts
* recent transactions
* exchange rates count

### Customers

* create customer
* list existing customers

### Accounts

* create account
* list existing accounts
* see balance and currency

### Transactions

* deposit into account
* withdraw from account
* transfer between accounts
* view recent transactions

### Exchange Rates

* create exchange rates
* list current exchange rates

---

## Notes

* This project is intentionally simple and focused on demonstrating backend integration.
* Authentication was not implemented because it was outside the scope of the technical assessment.
* The UI was designed as a lightweight internet banking demo.

---

## Future Improvements

* authentication and protected routes
* toast notifications
* better error states
* loading skeletons
* charts and account summaries
* responsive mobile polish

---

## Author

Greg Vargas

