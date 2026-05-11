# receipt-verify-tracker

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/example/receipt-verify-tracker/actions)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com/example/receipt-verify-tracker/releases)
[![Framework](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)

## Overview

This application provides real-time verification of receipts and transactions against a blockchain-based immutable ledger. The system aggregates photographic receipt data from mobile device inputs and cross-references transaction details against user-linked bank statements. When discrepancies or potentially fraudulent charges are identified, the application flags them instantly, allowing users to confirm or dispute each transaction. Built on a lightweight blockchain ledger, receipt-verify-tracker creates an immutable record of all verified transactions, offering a reliable audit trail for resolving unauthorized charges and merchant errors before they escalate into formal billing disputes. The application is particularly designed to support users managing multiple financial accounts with limited budgets, such as college students tracking spending across various sources.

## Installation

To install and run this application locally, ensure that Node.js (version 18 or later) is available on the development machine. The following commands will install dependencies and start the development server.

```bash
npm install
npm run dev
```

The application will be accessible at `http://localhost:3000` by default.

## Configuration

The application requires the following environment variables to be set. These values should be defined in a `.env.local` file at the project root.

| Variable Name | Description |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for the backend API endpoint. |
| `BLOCKCHAIN_NODE_URL` | URL of the blockchain node used for ledger operations. |
| `DATABASE_CONNECTION_STRING` | Connection string for the primary application database. |
| `JWT_SECRET` | Secret key used for signing JSON Web Tokens for authentication. |
| `BANK_API_KEY` | API key for accessing external bank statement data. |
| `RECEIPT_STORAGE_BUCKET` | Cloud storage bucket name for receipt image uploads. |

## Contributing

Contributions to this project are welcome. Contributors are requested to open an issue on the repository to discuss proposed changes before submitting a pull request. All pull requests should be made against the main branch and must include a clear description of the modifications and their purpose. The maintainers will review contributions and provide feedback in a timely manner.

## License

This project is released under the MIT License. See LICENSE for details.