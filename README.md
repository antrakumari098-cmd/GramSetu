# GramSetu (ग्रामसेतु)
### Decentralized e-Governance Transparency Registry for Gram Panchayats
*Powered by React, Tailwind CSS, and Permissioned Blockchain Simulation.*

GramSetu is a decentralized transparency and accountability platform designed for Gram Panchayats, aligning with the standards of the Ministry of Panchayati Raj and the National Informatics Centre (NIC), Government of India. It addresses the critical challenges in rural e-governance: funds tracking, physical milestone verification, and citizen grievance redressal.

---

## 🌟 Key Features

1. **Tamper-Proof Scheme Registry**  
   All administrative approvals and project budget bounds are immutably logged. Historical ledger entries are secure and linked cryptographically.
   
2. **Geo-Tagged Progress Validation**  
   Updates require Panchayat Officers to upload photographic proof containing embedded GPS metadata (latitude/longitude) and timestamps to confirm construction milestones.

3. **Multilevel Officer Dashboard**  
   - **Citizen Desk:** Public project searches, village filtering, physical progress tracking, and direct dispute logging.
   - **Panchayat Console:** Scheme registers, milestone updates, GPS photo links, and fund release requests.
   - **District Office:** Financial approval portals, grievance logs, automated cost-to-progress mismatch scanners, and full ledger audits.

4. **Live Blockchain & IPFS Simulation**  
   Real-time block generation, cryptographic hash calculators, transaction trees, and IPFS metadata pointers. Includes an interactive ledger mining simulator on the homepage.

---

## 🛠️ Tech Stack

- **Framework:** React (Functional Components + Hooks)
- **Styling:** Tailwind CSS (configured for NIC government palette standards)
- **Icons:** Lucide React
- **Routing:** React Router v6
- **State Management:** React Context API (persistent state via LocalStorage)

---

## 🚦 Quick Start & Installation

To run the application locally on your machine, follow these instructions:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Setup Steps
1. **Navigate to the project root:**
   ```bash
   cd gramsetu
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the local address displayed (typically `http://localhost:5173/`).

4. **Build production bundles:**
   ```bash
   npm run build
   ```

---

## 🔑 Demo Access & Role Switching

For testing and demonstration, use the **User Profile Switcher (top-right dropdown in the Header)** to cycle through user personas instantly:
- **Citizen:** Access search tools, read ledger details, check hashes, and file complaints.
- **Panchayat Officer:** Register a project (mines initial block) or log progress (updates physical %).
- **District Officer:** Approve fund requests, update citizen complaints status, or scan for anomalies in the risk panel.
