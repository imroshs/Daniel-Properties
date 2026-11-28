# NRI Property Management & Investor Launch Platform

A lightweight, modern, responsive web application built directly from **DOC-20261127-WA0013.pdf** (*"Investor & Business Launch Plan: A service-led property platform with a focus on NRI owners and long-term rental income"*, Founder: **Daniel Rijo**, November 2026).

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm`

### Step-by-Step Commands

1. **Clone or open repository directory:**
   ```bash
   cd "C:\Users\ARYAN\OneDrive\Desktop\BK Repo\P-New"
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   # On Windows PowerShell if script execution is restricted:
   # npm.cmd install
   ```

3. **Start the Local Development Server:**
   ```bash
   npm run dev
   # Or on Windows PowerShell:
   # npm.cmd run dev
   ```
   Open your browser to the local URL displayed (default: `http://localhost:5173/`).

4. **Build for Production (Optional):**
   ```bash
   npm run build
   # Or:
   # npm.cmd run build
   ```

---

## 📊 Core Features & Document Alignment

All features and metrics correspond directly to `DOC-20261127-WA0013.pdf`:

### 1. Executive Dashboard (Slide 01 & Overview)
- **Founder & Vision**: Service-led property management for NRI owners in Tamil Nadu, India.
- **Key Financial Markers**:
  - Indicative Valuation: **₹20 Lakh**
  - Proposed Initial Capital: **₹5 Lakh**
  - Proposed Asset Funding Loan: **₹15 Lakh**
  - Launch Threshold Runway: Current **₹75,000** raised vs **₹1,00,000** minimum begin threshold (**₹25,000 gap**) and **₹1,25,000** full start budget.

### 2. Investor Cap Table & Funding Position (Slides 01, 04, 05, 07)
- **Founding Team Initial Capital**:
  - **Daniel Rijo** (Founder): 40% equity | ₹2,00,000 capital | 40% loan allocation (₹8L exposure)
  - **Vignesh** (Investor 1): 20% equity | ₹2,00,000 capital | 20% loan allocation (₹5L exposure)
  - **Sedupathi** (Investor 2): 10% equity | ₹1,00,000 capital | 10% loan allocation (₹2.5L exposure)
  - **Future Fundraising Pool**: 30% reserved (Founder proposes servicing EMI until funds raised)
- **Interactive Capital Logger**: Record capital deposits to dynamically eliminate the ₹25k launch gap in real time.
- **Equity Fundraising Tranches (Slide 07)**:
  - **Level 1**: First 10% equity @ ₹50,000 per 1% = ₹5 Lakh (Implied ₹50L valuation)
  - **Level 2**: Next 10% equity @ ₹1,00,000 per 1% = ₹10 Lakh (Implied ₹1 Cr valuation)
  - **Level 3**: Final 10% equity @ ₹2,00,000 per 1% = ₹20 Lakh (Implied ₹2 Cr valuation)
- **Investor Referral Portal**: Enable investors to submit qualified property-owner and tenant leads.

### 3. Services & Three Business Lines (Slide 03)
- **Pillar 1: Tenant & Owner Services**: Rental agreements & renewals, tenant management & rent follow-up, legal assistance in Tamil Nadu, property maintenance & coordination.
- **Pillar 2: Property Services**: Electrical, plumbing, carpentry, interior work & painting, land registration assistance (TNREGINET / EC), and car rentals.
- **Pillar 3: Property Operations & Assets**: Manage owner properties like Airbnb (commission), rent company-owned properties like Airbnb, buy & rent company-owned properties, and invest in residential/commercial assets.
- **Interactive Service Dispatch**: NRI owners can create service tickets with real-time operational status.

### 4. Company Setup & Registrations (Slide 02)
Tracks the 8 statutory compliance milestones targeted for **December 2026 – January 2027**:
1. Certificate of Incorporation
2. Company PAN and TAN
3. Company Current Account
4. GST Registration
5. Udyam Registration (MSME)
6. Trademark Application
7. Applicable Tamil Nadu Registrations
8. Proof of Company & Registered-Office Address
*Includes interactive status toggles between Pending, In Progress, and Completed.*

### 5. NRI Property & Asset Portfolio (Slides 03, 08)
- Managed NRI owner properties in Chennai, Coimbatore, and Madurai.
- Company-owned beachfront Airbnb suite on ECR (East Coast Road).
- Target commercial pipeline acquisitions.
- Real-time monthly rental income and platform fee aggregators.

### 6. Roadmap & NRI Flow Direction (Slides 06, 08)
- **DEC 2026**: Start property search & lead acquisition.
- **JAN 2027**: Website development & launch.
- **ONGOING**: Investor support, marketing reach, and asset acquisitions.
- **NRI-to-Local Operations Workflow Diagram**: Remote NRI owner &rarr; Local physical management squad &rarr; Long-term passive income.

### 7. Interactive Financial Suite
- **₹15L Asset Funding Loan & EMI Calculator**: Customizable interest rate and tenure with exact monthly breakdown across Daniel (40%), Vignesh (20%), Sedupathi (10%), and Founder 30% reserve buffer.
- **Airbnb vs Long-Term Lease Yield Comparison**: Dynamic comparison of occupancy rates, tariffs, and platform commissions.
- **Equity Tranche Dilution Simulator**: Calculates investment vs implied company valuation multiples.

---

## 🎨 UI/UX Design System
- **Strict 60-30-10 Color Architecture**:
  - `60%`: Neutral slate canvas (`#F8FAFC`, `#FFFFFF`)
  - `30%`: Slate/Charcoal text and crisp structural borders (`#0F172A`, `#334155`, `#E2E8F0`)
  - `10%`: Vibrant Teal highlight (`#0D9488`) for active tabs, primary actions, and key progress meters.
- **Zero-clutter layout**: Generous whitespace, responsive on desktop and mobile, with clean hover feedback and persistent single-click navigation.
