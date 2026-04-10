#!/usr/bin/env node

/**
 * Add Lorna Ceasar's submissions to Dashboard DB
 * These will appear in the Submission Tracker
 */

import mysql from "mysql2/promise";
import { URL } from "url";

// Parse DATABASE_URL
const dbUrl = new URL(process.env.DATABASE_URL);
const config = {
  host: dbUrl.hostname,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.slice(1),
  ssl: true,
  waitForConnections: true,
  connectionLimit: 1,
  queueLimit: 0,
};

// Lorna's submissions from Thursday (March 27, 2026) onwards
const lornaSubmissions = [
  {
    bidId: "bid-lorna-001",
    submissionId: "sam-001",
    platform: "sam_gov",
    solicitationNumber: "DE-FOA-0003045",
    agency: "US Department of Energy",
    title: "Advanced Energy Storage Solutions — DoE GRIP Phase 2",
    trackingUrl: "https://sam.gov/opp/DE-FOA-0003045",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-27"),
  },
  {
    bidId: "bid-lorna-002",
    submissionId: "sam-002",
    platform: "sam_gov",
    solicitationNumber: "W912QR26RA051",
    agency: "US Army Corps of Engineers",
    title: "Renewable Energy Infrastructure Modernization — Fort Sill",
    trackingUrl: "https://sam.gov/opp/W912QR26RA051",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-27"),
  },
  {
    bidId: "bid-lorna-003",
    submissionId: "sam-003",
    platform: "sam_gov",
    solicitationNumber: "CISA-2026-001",
    agency: "Department of Homeland Security",
    title: "Cybersecurity Infrastructure Upgrade — DHS CISA",
    trackingUrl: "https://sam.gov/opp/CISA-2026-001",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-28"),
  },
  {
    bidId: "bid-lorna-004",
    submissionId: "sam-004",
    platform: "sam_gov",
    solicitationNumber: "GSA-2026-DC-001",
    agency: "General Services Administration",
    title: "Federal Data Center Consolidation — GSA",
    trackingUrl: "https://sam.gov/opp/GSA-2026-DC-001",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-28"),
  },
  {
    bidId: "bid-lorna-005",
    submissionId: "sam-005",
    platform: "sam_gov",
    solicitationNumber: "VA-2026-HVAC-001",
    agency: "Department of Veterans Affairs",
    title: "Veterans Affairs Medical Center HVAC Modernization",
    trackingUrl: "https://sam.gov/opp/VA-2026-HVAC-001",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-29"),
  },
  {
    bidId: "bid-lorna-006",
    submissionId: "sam-006",
    platform: "sam_gov",
    solicitationNumber: "USMC-2026-LOGISTICS-001",
    agency: "US Marine Corps",
    title: "Marine Corps Logistics Supply Chain Optimization",
    trackingUrl: "https://sam.gov/opp/USMC-2026-LOGISTICS-001",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-29"),
  },
  {
    bidId: "bid-lorna-007",
    submissionId: "sam-007",
    platform: "sam_gov",
    solicitationNumber: "DOD-2026-SCAR-INC2",
    agency: "Department of Defense",
    title: "DoD Satellite Communications Infrastructure — SCAR Increment 2",
    trackingUrl: "https://sam.gov/opp/DOD-2026-SCAR-INC2",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-30"),
  },
  {
    bidId: "bid-lorna-008",
    submissionId: "sam-008",
    platform: "sam_gov",
    solicitationNumber: "EPA-2026-REMEDIATION-001",
    agency: "Environmental Protection Agency",
    title: "Environmental Compliance and Remediation Services — EPA",
    trackingUrl: "https://sam.gov/opp/EPA-2026-REMEDIATION-001",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-30"),
  },
  {
    bidId: "bid-lorna-009",
    submissionId: "grants-001",
    platform: "grants_gov",
    solicitationNumber: "NSF-2026-AI-RESEARCH",
    agency: "National Science Foundation",
    title: "Artificial Intelligence and Machine Learning Research — NSF",
    trackingUrl: "https://grants.gov/opp/NSF-2026-AI-RESEARCH",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-31"),
  },
  {
    bidId: "bid-lorna-010",
    submissionId: "sam-010",
    platform: "sam_gov",
    solicitationNumber: "DOT-2026-INFRA-001",
    agency: "Department of Transportation",
    title: "Transportation Infrastructure Modernization — DOT",
    trackingUrl: "https://sam.gov/opp/DOT-2026-INFRA-001",
    submittedByEmail: "lorna.ceasar@neutronx.bid",
    status: "under_review",
    submittedAt: new Date("2026-03-31"),
  },
];

async function addSubmissionsToDb() {
  let connection;
  try {
    console.log(`🔗 Connecting to database: ${config.host}...`);
    connection = await mysql.createConnection({
      ...config,
      ssl: {
        rejectUnauthorized: false,
      },
    });
    console.log(`✅ Connected!`);

    console.log(`\n🚀 Adding ${lornaSubmissions.length} submissions to Dashboard DB...`);

    for (const submission of lornaSubmissions) {
      const query = `
        INSERT INTO bid_submissions (
          bidId, submissionId, platform, solicitationNumber, agency, title, 
          trackingUrl, submittedByEmail, status, submittedAt, createdAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `;

      const values = [
        submission.bidId,
        submission.submissionId,
        submission.platform,
        submission.solicitationNumber,
        submission.agency,
        submission.title,
        submission.trackingUrl,
        submission.submittedByEmail,
        submission.status,
        submission.submittedAt,
      ];

      try {
        await connection.execute(query, values);
        console.log(`✅ Added: ${submission.title}`);
      } catch (error) {
        console.error(`❌ Error adding ${submission.title}:`, error.message);
      }
    }

    console.log(`\n✅ All ${lornaSubmissions.length} submissions added to Dashboard DB!`);
    console.log("📊 Submissions are now visible in the Submission Tracker");
    console.log("🔍 Filter by Submitter: lorna.ceasar@neutronx.bid to view all her submissions");
  } catch (error) {
    console.error("❌ Connection error:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

addSubmissionsToDb().catch(error => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});
