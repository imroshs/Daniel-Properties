// Initial seed data extracted directly from DOC-20261127-WA0013.pdf

export const initialData = {
  company: {
    name: "NRI Property Management Platform",
    tagline: "A service-led property platform with a focus on NRI owners and long-term rental income",
    founder: "Daniel Rijo",
    presentationDate: "November 2026",
    indicativeValuation: 2000000, // ₹20 Lakh
    initialCapitalProposed: 500000, // ₹5 Lakh
    assetFundingLoanProposed: 1500000, // ₹15 Lakh
    launchThreshold: {
      totalRaisedSoFar: 75000,
      minimumTargetToBegin: 100000,
      estimatedStartAmount: 125000,
      currentGapToLaunch: 25000,
      currentGapToStart: 50000
    }
  },

  capTable: [
    {
      id: "daniel",
      name: "Daniel Rijo",
      role: "Founder",
      avatarInit: "D",
      proposedCapital: 200000,
      proposedEquityPercent: 40,
      loanSharePercent: 40,
      loanExposure: 800000, // ₹8L exposure + interest
      capitalPaidSoFar: 25000,
      color: "teal",
      notes: "Proposes to service loan EMI for 30% reserve until funds are raised"
    },
    {
      id: "vignesh",
      name: "Vignesh",
      role: "Investor 1",
      avatarInit: "V",
      proposedCapital: 200000,
      proposedEquityPercent: 20,
      loanSharePercent: 20,
      loanExposure: 500000, // ₹5L exposure + interest
      capitalPaidSoFar: 25000,
      color: "sky",
      notes: "Co-investor & strategic local partner"
    },
    {
      id: "sedupathi",
      name: "Sedupathi",
      role: "Investor 2",
      avatarInit: "S",
      proposedCapital: 100000,
      proposedEquityPercent: 10,
      loanSharePercent: 10,
      loanExposure: 250000, // ₹2.5L exposure + interest
      capitalPaidSoFar: 25000,
      color: "emerald",
      notes: "Co-investor & network advisory"
    },
    {
      id: "future-tranches",
      name: "Future Fundraising",
      role: "Reserved Pool",
      avatarInit: "F",
      proposedCapital: 0,
      proposedEquityPercent: 30,
      loanSharePercent: 0,
      loanExposure: 0,
      capitalPaidSoFar: 0,
      color: "slate",
      notes: "Reserved for 3 fundraising tranches; Founder services EMI until closed"
    }
  ],

  fundraisingTranches: [
    {
      level: 1,
      title: "Level 1: First 10% Equity",
      equityPercent: 10,
      pricePerPercent: 50000, // ₹50,000 per 1%
      totalTrancheCapital: 500000, // ₹5 Lakh
      impliedValuation: 5000000, // ₹50 Lakh
      status: "Upcoming",
      targetTimeline: "Q1 2027",
      description: "Seed tranche to solidify operational foundation and platform technology."
    },
    {
      level: 2,
      title: "Level 2: Next 10% Equity",
      equityPercent: 10,
      pricePerPercent: 100000, // ₹1,00,000 per 1%
      totalTrancheCapital: 1000000, // ₹10 Lakh
      impliedValuation: 10000000, // ₹1 Crore
      status: "Planned",
      targetTimeline: "Q2-Q3 2027",
      description: "Scale property acquisition and expansion across key Tamil Nadu NRI corridors."
    },
    {
      level: 3,
      title: "Level 3: Final 10% Equity",
      equityPercent: 10,
      pricePerPercent: 200000, // ₹2,00,000 per 1%
      totalTrancheCapital: 2000000, // ₹20 Lakh
      impliedValuation: 20000000, // ₹2 Crore
      status: "Planned",
      targetTimeline: "Late 2027 - 2028",
      description: "Commercial & high-yield asset acquisitions and multi-city property cluster rollout."
    }
  ],

  companyRegistrations: [
    {
      id: "incorp",
      name: "Certificate of Incorporation",
      category: "Corporate Legal",
      targetPeriod: "Dec 2026 - Jan 2027",
      status: "In Progress",
      authority: "Ministry of Corporate Affairs (MCA)",
      deliverable: "CIN, SPICe+ Part B Filing, Articles of Association",
      notes: "Drafting MoA/AoA with core property management and asset leasing clauses."
    },
    {
      id: "pantan",
      name: "Company PAN and TAN",
      category: "Tax Compliance",
      targetPeriod: "January 2027",
      status: "In Progress",
      authority: "Income Tax Department",
      deliverable: "Company PAN Card & TAN Allotment Letter",
      notes: "Generated concurrently with SPICe+ incorporation certificate."
    },
    {
      id: "bank",
      name: "Company Current Account",
      category: "Banking",
      targetPeriod: "January 2027",
      status: "Pending",
      authority: "Designated Commercial Bank (HDFC/ICICI/SBI)",
      deliverable: "Active Current Account, NetBanking & Corporate UPI",
      notes: "Requires incorporation certificate, board resolution, and director KYC."
    },
    {
      id: "gst",
      name: "GST Registration",
      category: "Indirect Tax",
      targetPeriod: "January 2027",
      status: "Pending",
      authority: "GSTN Tamil Nadu",
      deliverable: "GSTIN Certificate",
      notes: "Evaluation of marketplace commission rules & interstate NRI service invoicing."
    },
    {
      id: "udyam",
      name: "Udyam Registration",
      category: "MSME Benefits",
      targetPeriod: "January 2027",
      status: "Pending",
      authority: "Ministry of MSME",
      deliverable: "Udyam Registration Certificate",
      notes: "Enables priority banking benefits, government schemes, and MSME protections."
    },
    {
      id: "trademark",
      name: "Trademark Application",
      category: "Intellectual Property",
      targetPeriod: "December 2026",
      status: "In Progress",
      authority: "Controller General of Patents, Designs and Trademarks",
      deliverable: "Form TM-A Filing & Application Number",
      notes: "Class 36 (Real estate affairs) & Class 37 (Building construction and repair)."
    },
    {
      id: "tn-registrations",
      name: "Applicable Tamil Nadu Registrations",
      category: "State Compliance",
      targetPeriod: "January 2027",
      status: "Pending",
      authority: "Tamil Nadu Labour Dept & Local Municipal Corporation",
      deliverable: "Shop & Establishment Act License, Professional Tax",
      notes: "Mandatory local business registration for physical coordination office in TN."
    },
    {
      id: "office-proof",
      name: "Proof of Company & Registered-Office Address",
      category: "Corporate Governance",
      targetPeriod: "December 2026",
      status: "Completed",
      authority: "Local Utility / Property Owner NOC",
      deliverable: "Commercial Lease Agreement, Electricity Bill, Owner NOC",
      notes: "Premises finalized for registered office setup in Tamil Nadu."
    }
  ],

  servicesCatalog: [
    {
      category: "Tenant & Owner Services",
      tagline: "End-to-end peace of mind for NRI landlords living thousands of miles away",
      items: [
        {
          id: "tos-1",
          name: "Rental Agreements and Renewals",
          description: "Drafting legally vetted rental contracts, digital e-stamping, biometric/Aadhaar verification, and timely renewal coordination with tenants.",
          turnaround: "24-48 hours",
          pricing: "₹1,999 per agreement",
          includedInPlan: "Free for Annual Managed Owners"
        },
        {
          id: "tos-2",
          name: "Tenant Management & Rent Follow-Up",
          description: "Systematic monthly rent collection, automated payment reminders, escrow/direct deposit to NRI NRO/NRE accounts, and monthly financial statement generation.",
          turnaround: "Continuous monthly",
          pricing: "6% - 8% of monthly rent",
          includedInPlan: "Standard Management"
        },
        {
          id: "tos-3",
          name: "Legal Assistance for Owners & Tenants",
          description: "Empaneled real-estate legal counsel for dispute resolution, eviction proceedings, police verification filing, and lease compliance audits in Tamil Nadu.",
          turnaround: "On consultation",
          pricing: "Tailored retainer / case-by-case",
          includedInPlan: "Discounted for Premium Clients"
        },
        {
          id: "tos-4",
          name: "Property Maintenance & Coordination",
          description: "Quarterly photographic/video inspection reports, pre-move in and post-vacating condition auditing, and 24/7 emergency response coordination.",
          turnaround: "Immediate response",
          pricing: "₹4,999/year or included in active management",
          includedInPlan: "All Active Leases"
        }
      ]
    },
    {
      category: "Property Services",
      tagline: "Dedicated on-ground maintenance squad with vetted Tamil Nadu technicians",
      items: [
        {
          id: "ps-1",
          name: "Electrical, Plumbing and Carpentry",
          description: "Licensed electricians and certified plumbers for repairs, sanitary fixtures, deep electrical audits, inverter setups, and custom wood carpentry.",
          turnaround: "Same-day or next-day",
          pricing: "Fixed rate card + materials at actuals",
          includedInPlan: "On-demand"
        },
        {
          id: "ps-2",
          name: "Interior Work and Painting",
          description: "Full apartment repainting (Asian Paints/Berger), modular kitchen upgrades, false ceiling, deep chemical cleaning, and tenant turnover refurbishment.",
          turnaround: "3-7 business days",
          pricing: "Sq.ft based transparent quote",
          includedInPlan: "Project-based"
        },
        {
          id: "ps-3",
          name: "Land Registration Assistance",
          description: "Assistance with Tamil Nadu Registration Department (TNREGINET), Encumbrance Certificate (EC) retrieval, Patta/Chitta name transfer, and sub-registrar liaison.",
          turnaround: "5-10 business days",
          pricing: "₹4,500 - ₹9,500 service fee",
          includedInPlan: "Specialist Advisory"
        },
        {
          id: "ps-4",
          name: "Car Rental & Chauffeur Services",
          description: "Dedicated airport pickup and premium self-drive/chauffeur-driven vehicle rentals for NRI owners visiting Tamil Nadu on holiday or business.",
          turnaround: "Immediate booking",
          pricing: "Daily / weekly corporate tariffs",
          includedInPlan: "Concierge Add-on"
        }
      ]
    },
    {
      category: "Property Operations & Assets",
      tagline: "Optimizing asset yield via short-term stays, company assets, and strategic investments",
      items: [
        {
          id: "poa-1",
          name: "Manage Owner Properties Like Airbnb (Commission)",
          description: "Turn vacant premium NRI villas and apartments into high-yield short-stay homestays. We handle guest staging, professional photography, listing, key exchange, 24/7 guest support, and housekeeping.",
          turnaround: "Listing ready in 7 days",
          pricing: "15% - 20% commission on gross bookings",
          includedInPlan: "High Yield Model"
        },
        {
          id: "poa-2",
          name: "Rent Out Company-Owned Properties Like Airbnb",
          description: "Operating corporate-leased and company-owned suites as branded boutique stays in business and tourist hubs across Tamil Nadu (Chennai, Coimbatore, Madurai, ECR).",
          turnaround: "Active operations",
          pricing: "Dynamic nightly rates (₹2,500 - ₹8,500/night)",
          includedInPlan: "Proprietary Asset Revenue"
        },
        {
          id: "poa-3",
          name: "Buy and Rent Company-Owned Properties",
          description: "Acquisition of strategically discounted distress or high-capital-appreciation residential units funded by initial capital and the ₹15L asset funding loan.",
          turnaround: "Long-term hold",
          pricing: "Targeting 8-11% blended net rental + capital yield",
          includedInPlan: "Balance Sheet Growth"
        },
        {
          id: "poa-4",
          name: "Invest in Residential & Commercial Assets",
          description: "Diversification into suburban commercial retail shops, co-working studios, and rental complexes generating steady monthly cash distributions.",
          turnaround: "Strategic allocation",
          pricing: "Syndicated and direct balance sheet holdings",
          includedInPlan: "Long-term Passive Income"
        }
      ]
    }
  ],

  sampleProperties: [
    {
      id: "prop-101",
      title: "Silver Oak Residency - 3BHK Penthouse",
      category: "Owner Managed (Airbnb)",
      location: "OMR, Thoraipakkam, Chennai",
      ownerName: "Karthik Subramanian (NRI, Singapore)",
      tenantStatus: "Active Stays (Airbnb 84% Occupancy)",
      monthlyIncome: 68000,
      managementFee: 10200, // 15% commission
      lastInspectionDate: "15 Nov 2026",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=80",
      details: "Spacious 1,950 sq.ft furnished unit with high-speed internet, power backup, and sea breeze."
    },
    {
      id: "prop-102",
      title: "Green Valley Villas - 4BHK Duplex",
      category: "Owner Managed (Long-Term)",
      location: "Avinashi Road, Coimbatore",
      ownerName: "Dr. Arun & Priya Nathan (NRI, London, UK)",
      tenantStatus: "Leased to IT Executive (Agreement valid till Oct 2027)",
      monthlyIncome: 42000,
      managementFee: 3360, // 8% fee
      lastInspectionDate: "20 Nov 2026",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&auto=format&fit=crop&q=80",
      details: "Private garden, solar water heater, gated community with 24/7 clubhouse security."
    },
    {
      id: "prop-103",
      title: "East Coast Heritage Suite - 2BHK",
      category: "Company-Owned (Airbnb)",
      location: "ECR, Mahabalipuram Highway, Chennai",
      ownerName: "Platform Asset Pool (Funded via Loan)",
      tenantStatus: "Weekend Beachfront Stays (Average ₹4,200/night)",
      monthlyIncome: 75000,
      managementFee: 75000, // 100% company revenue
      lastInspectionDate: "24 Nov 2026",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80",
      details: "Company flagship hospitality unit near Kovalam surf beach, generating recurring cashflow."
    },
    {
      id: "prop-104",
      title: "Temple Town Commercial Shop Unit",
      category: "Target Acquisition",
      location: "KK Nagar, Madurai",
      ownerName: "Under LOI Pipeline",
      tenantStatus: "Projected Retail Tenant (Pharmacare chain)",
      monthlyIncome: 28000,
      managementFee: 28000,
      lastInspectionDate: "Due Dec 2026",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80",
      details: "Corner shop with high footfall, identified in December 2026 property search pipeline."
    }
  ],

  roadmapMilestones: [
    {
      id: "rm-1",
      timeline: "DEC 2026",
      phase: "Phase 1: Foundation & Sourcing",
      title: "Start Property Search & Lead Identification",
      objectives: [
        "Identify suitable high-yield residential properties across Chennai & Coimbatore",
        "Engage prospective NRI owner leads residing in UAE, Singapore, UK, and USA",
        "Initiate statutory documentation (Incorporation, Trademark, Proof of registered office)"
      ],
      progress: 65,
      badge: "In Progress"
    },
    {
      id: "rm-2",
      timeline: "JAN 2027",
      phase: "Phase 2: Platform Launch & Banking",
      title: "Website Development & Operational Go-Live",
      objectives: [
        "Deploy owner portal, tenant self-service, and maintenance ticket tracking web app",
        "Finalize Company PAN/TAN, Current Account opening, and GST/Udyam approvals",
        "Close ₹25k launch gap to surpass ₹1,00,000 threshold and initiate early deployments"
      ],
      progress: 25,
      badge: "Target Next"
    },
    {
      id: "rm-3",
      timeline: "ONGOING 2027+",
      phase: "Phase 3: Scale & Asset Acquisition",
      title: "Investor Support, Marketing & Asset Funding Loan",
      objectives: [
        "Mobilize investor networks for qualified property-owner & tenant referrals",
        "Disburse ₹15 Lakh asset funding loan into high-yielding company rental units",
        "Initiate Equity Tranche Level 1 (10% at ₹50,000 per 1%) for regional expansion"
      ],
      progress: 0,
      badge: "Planned"
    }
  ],

  sampleServiceRequests: [
    {
      id: "SR-8801",
      propertyTitle: "Silver Oak Residency - 3BHK",
      serviceName: "AC Servicing & Electrical Checkup",
      category: "Property Services",
      requestedBy: "Karthik Subramanian (NRI Owner)",
      date: "2026-11-26",
      status: "Scheduled",
      technician: "Ramesh (Certified Electrician)",
      estimatedCost: 1800
    },
    {
      id: "SR-8802",
      propertyTitle: "Green Valley Villas - 4BHK",
      serviceName: "Rental Agreement e-Stamp & Renewal",
      category: "Tenant & Owner Services",
      requestedBy: "Dr. Arun Nathan (NRI Owner)",
      date: "2026-11-25",
      status: "In Progress",
      technician: "Legal Desk Tamil Nadu",
      estimatedCost: 1999
    },
    {
      id: "SR-8803",
      propertyTitle: "ECR Coastal Plot 4",
      serviceName: "TNREGINET Land Encumbrance Certificate",
      category: "Property Services",
      requestedBy: "Sedupathi (Investor Referral)",
      date: "2026-11-24",
      status: "Completed",
      technician: "Sub-Registrar Liaison Officer",
      estimatedCost: 4500
    }
  ],

  sampleInvestorLeads: [
    {
      id: "lead-1",
      referredBy: "Vignesh",
      contactName: "Balaji V. (NRI - Dubai, UAE)",
      propertyType: "3BHK Apartment in Anna Nagar, Chennai",
      serviceInterest: "Full Tenant Management & Rent Remittance",
      status: "Contacted",
      date: "2026-11-27"
    },
    {
      id: "lead-2",
      referredBy: "Sedupathi",
      contactName: "Murugan Swaminathan (NRI - California, USA)",
      propertyType: "Independent House in Saravanampatti, Coimbatore",
      serviceInterest: "Interior Painting + Airbnb Vacation Rental Conversion",
      status: "Qualified",
      date: "2026-11-26"
    }
  ]
};

// Storage helper with deep fallback merging
export const STORAGE_KEY = "nri_property_mgmt_v2";

export function loadPlatformData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.company && parsed.capTable && parsed.company.launchThreshold) {
        return {
          ...initialData,
          ...parsed,
          company: {
            ...initialData.company,
            ...parsed.company,
            launchThreshold: {
              ...initialData.company.launchThreshold,
              ...(parsed.company.launchThreshold || {})
            }
          }
        };
      }
    }
  } catch (e) {
    console.error("Failed to load from localStorage", e);
  }
  return initialData;
}

export function savePlatformData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save to localStorage", e);
  }
}
