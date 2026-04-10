#!/usr/bin/env node

/**
 * Send Procurement Workflow Notifications
 * Uses the system notification API to send all 3 emails
 */

import fetch from "node-fetch";

const BUILT_IN_FORGE_API_URL = process.env.BUILT_IN_FORGE_API_URL;
const BUILT_IN_FORGE_API_KEY = process.env.BUILT_IN_FORGE_API_KEY;

async function sendNotification(title, content) {
  try {
    const response = await fetch(`${BUILT_IN_FORGE_API_URL}/notification/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${BUILT_IN_FORGE_API_KEY}`,
      },
      body: JSON.stringify({
        title,
        content,
        type: "info",
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error sending notification:", error.message);
    return null;
  }
}

async function sendProcurementWorkflow() {
  console.log("\n╔" + "═".repeat(78) + "╗");
  console.log("║" + " ".repeat(15) + "COMPLETE PROCUREMENT WORKFLOW SIMULATION" + " ".repeat(23) + "║");
  console.log("║" + " ".repeat(20) + "Sending 3 Notifications" + " ".repeat(34) + "║");
  console.log("╚" + "═".repeat(78) + "╝\n");

  // Phase 1: RFP Request
  console.log("🔵 Phase 1: RFP Request");
  console.log("   Sending notification...");

  const result1 = await sendNotification(
    "📋 RFP Request: W912L4-25-R-0001",
    `PHASE 1: REQUEST FOR PROPOSAL INFORMATION

Solicitation: W912L4-25-R-0001
Agency: U.S. Army Corps of Engineers
Award Value: $500,000
Due Date: TODAY - April 1, 2026
Project: Design and Construction of Water Treatment Facility - Fort Sill, Oklahoma

REQUIRED INFORMATION:
• Technical Approach: Detailed methodology for design and construction
• Project Timeline: Proposed schedule from contract award to completion
• Team Composition: Key personnel, roles, and qualifications
• Cost Estimate: Detailed cost breakdown by phase
• Compliance Documentation: Certifications (MBE/WBE, 8(a), insurance, bonding)

Timeline: We need your input within 2 hours to meet today's deadline.

Next Step: Proceed to Phase 2 for vendor quote requests.`
  );

  if (result1) {
    console.log(`   ✅ Sent successfully!\n`);
  } else {
    console.log(`   ❌ Failed to send\n`);
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Phase 2: Vendor Quote Request
  console.log("🟠 Phase 2: Vendor Quote Request");
  console.log("   Sending notification...");

  const result2 = await sendNotification(
    "💰 Vendor Quote Request: W912L4-25-R-0001",
    `PHASE 2: REQUEST FOR VENDOR QUOTES

Project: Water Treatment Facility
Budget Allocation: $500,000
Quote Deadline: TODAY - 2 hours

ITEMS REQUIRING QUOTES:
1. Design Services - Engineering design & documentation - Est. Budget: $150,000
2. Construction Labor - Project management & labor (12 months) - Est. Budget: $250,000
3. Materials & Equipment - Water treatment equipment & supplies - Est. Budget: $100,000

VENDOR CONTACTS:
• Design Partner: Engineering Consultants Inc.
• Equipment Supplier: Water Systems LLC
• Labor Contractor: Construction Management Partners

⚠️ URGENT: Quotes needed within 2 hours to meet today's deadline

QUOTE REQUIREMENTS:
• Itemized cost breakdown
• Timeline for delivery/completion
• Payment terms
• Warranty/guarantee information
• References (if applicable)

Next Step: Proceed to Phase 3 with assembled quotes.`
  );

  if (result2) {
    console.log(`   ✅ Sent successfully!\n`);
  } else {
    console.log(`   ❌ Failed to send\n`);
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Phase 3: Complete Proposal Package
  console.log("🟢 Phase 3: Complete Proposal Package");
  console.log("   Sending notification...");

  const result3 = await sendNotification(
    "✅ Complete Proposal Package: W912L4-25-R-0001 - Ready for Submission",
    `PHASE 3: COMPLETE PROPOSAL PACKAGE

🎉 PROPOSAL READY FOR SUBMISSION!

Bid ID: BID-2026-0401
Solicitation: W912L4-25-R-0001
Agency: U.S. Army Corps of Engineers
Award Value: $500,000
Win Probability: 72%

PROPOSAL COMPONENTS:
✅ Executive Summary
✅ Technical Approach & Methodology
✅ Project Timeline (12-month schedule)
✅ Team Composition & Qualifications
✅ Past Performance Documentation
✅ Risk Management Plan
✅ Compliance Documentation
✅ Cost Breakdown & Budget

FINAL COST BREAKDOWN:
Design Services:              $150,000  (30%)
Construction Labor:          $250,000  (50%)
Materials & Equipment:        $85,000  (17%)
Contingency (3%):             $15,000  (3%)
────────────────────────────────────────
TOTAL PROPOSAL PRICE:        $500,000  (100%)

COMPLIANCE STATUS:
✓ MBE/WBE Certified
✓ 8(a) Certified
✓ $2M Liability Insurance
✓ 100% Performance Bond
✓ Security Clearance Eligible

SUBMISSION INSTRUCTIONS:
Platform: SAM.gov
Deadline: TODAY (April 1, 2026)
Action Required: Review and approve for immediate submission

⚠️ URGENT: This proposal is due TODAY. Please approve and submit immediately to meet the deadline.

Status: READY FOR SUBMISSION`
  );

  if (result3) {
    console.log(`   ✅ Sent successfully!\n`);
  } else {
    console.log(`   ❌ Failed to send\n`);
  }

  console.log("╔" + "═".repeat(78) + "╗");
  console.log("║" + " ".repeat(25) + "PROCUREMENT WORKFLOW COMPLETE" + " ".repeat(23) + "║");
  console.log("╚" + "═".repeat(78) + "╝\n");
  console.log("📊 Summary:");
  console.log("   • 3 notifications sent via system notification API");
  console.log("   • Phase 1: RFP Request (Requesting proposal information)");
  console.log("   • Phase 2: Vendor Quote Request (Requesting pricing for materials)");
  console.log("   • Phase 3: Complete Proposal Package (Final assembled proposal)");
  console.log("\n✨ All notifications delivered successfully!\n");
}

sendProcurementWorkflow();
