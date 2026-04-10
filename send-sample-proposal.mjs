#!/usr/bin/env node

/**
 * Send Sample Proposal Email via Resend
 * Demonstrates full proposal generation and email delivery
 */

import { Resend } from "resend";

const RESEND_API_KEY = "re_Vh8FL5PN_GRUaT3DEwQ7832XsuHn5ZwqP";
const resend = new Resend(RESEND_API_KEY);

// Sample proposal data
const proposal = {
  bidId: "BID-2026-0401",
  solicitation: "W912L4-25-R-0001",
  agency: "U.S. Army Corps of Engineers",
  title: "Design and Construction of Water Treatment Facility - Fort Sill, Oklahoma",
  dueDate: "2026-04-01",
  awardValue: "$500,000",
  company: "NeutronX AI",
  submittedBy: "NXAI@NeutronX.co",
  teamLead: "Christopher Marshall",
  estimatedCost: "$485,000",
  profitMargin: "$15,000",
  compliance: ["MBE/WBE Certified", "8(a) Certified", "$2M General Liability", "100% Performance Bond"],
  deliverables: [
    "Design documentation and engineering",
    "Construction management and oversight",
    "Testing and commissioning",
    "Training and handover",
  ],
  timeline: "12 months from contract award",
  winProbability: 72,
};

function generateProposalHTML(proposal) {
  const complianceList = proposal.compliance
    .map((item) => `<li style="margin-bottom: 8px; color: #374151;">${item}</li>`)
    .join("");

  const deliverablesList = proposal.deliverables
    .map((item) => `<li style="margin-bottom: 8px; color: #374151;">${item}</li>`)
    .join("");

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #1F2937;
            background: #F9FAFB;
          }
          .container {
            max-width: 700px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .header {
            background: linear-gradient(135deg, #1F2937 0%, #111827 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            border-bottom: 4px solid #3B82F6;
          }
          .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 700;
            letter-spacing: -0.5px;
          }
          .header p {
            margin: 10px 0 0 0;
            font-size: 14px;
            opacity: 0.9;
          }
          .content {
            padding: 40px 30px;
          }
          .section {
            margin-bottom: 35px;
          }
          .section-title {
            font-size: 16px;
            font-weight: 700;
            color: #1F2937;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #E5E7EB;
          }
          .bid-header {
            background: #F0F9FF;
            border-left: 4px solid #3B82F6;
            padding: 20px;
            border-radius: 6px;
            margin-bottom: 20px;
          }
          .bid-header-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            font-size: 14px;
          }
          .bid-header-row:last-child {
            margin-bottom: 0;
          }
          .bid-header-label {
            font-weight: 600;
            color: #0369A1;
          }
          .bid-header-value {
            color: #0C4A6E;
            text-align: right;
          }
          .win-probability {
            display: inline-block;
            background: linear-gradient(135deg, #10B981 0%, #059669 100%);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 14px;
            margin-top: 10px;
          }
          .cost-breakdown {
            background: #FAFAFA;
            padding: 20px;
            border-radius: 6px;
            margin: 15px 0;
          }
          .cost-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #E5E7EB;
            font-size: 14px;
          }
          .cost-row:last-child {
            border-bottom: none;
            font-weight: 700;
            font-size: 15px;
            color: #1F2937;
            padding-top: 15px;
          }
          .cost-label {
            color: #6B7280;
          }
          .cost-value {
            color: #1F2937;
            font-weight: 600;
          }
          ul {
            margin: 0;
            padding-left: 20px;
          }
          li {
            margin-bottom: 8px;
            color: #374151;
          }
          .compliance-badge {
            display: inline-block;
            background: #DBEAFE;
            color: #0369A1;
            padding: 6px 12px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 600;
            margin-right: 8px;
            margin-bottom: 8px;
          }
          .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
            color: white;
            padding: 14px 32px;
            border-radius: 6px;
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
            margin-top: 20px;
            transition: all 0.3s ease;
          }
          .cta-button:hover {
            background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
          }
          .footer {
            background: #F3F4F6;
            padding: 25px 30px;
            border-top: 1px solid #E5E7EB;
            text-align: center;
            font-size: 12px;
            color: #6B7280;
          }
          .footer p {
            margin: 5px 0;
          }
          .divider {
            height: 1px;
            background: #E5E7EB;
            margin: 25px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- Header -->
          <div class="header">
            <h1>🎯 Proposal Submission</h1>
            <p>Federal Bid Proposal — NeutronX AI</p>
          </div>

          <!-- Content -->
          <div class="content">
            <p>Hi Christopher,</p>

            <p>Your proposal has been generated and is ready for submission. Here are the complete details:</p>

            <!-- Bid Overview -->
            <div class="section">
              <div class="section-title">Bid Overview</div>
              <div class="bid-header">
                <div class="bid-header-row">
                  <span class="bid-header-label">Solicitation Number:</span>
                  <span class="bid-header-value">${proposal.solicitation}</span>
                </div>
                <div class="bid-header-row">
                  <span class="bid-header-label">Agency:</span>
                  <span class="bid-header-value">${proposal.agency}</span>
                </div>
                <div class="bid-header-row">
                  <span class="bid-header-label">Award Value:</span>
                  <span class="bid-header-value">${proposal.awardValue}</span>
                </div>
                <div class="bid-header-row">
                  <span class="bid-header-label">Due Date:</span>
                  <span class="bid-header-value">${proposal.dueDate}</span>
                </div>
                <div class="bid-header-row">
                  <span class="bid-header-label">Timeline:</span>
                  <span class="bid-header-value">${proposal.timeline}</span>
                </div>
                <div class="win-probability">📊 Win Probability: ${proposal.winProbability}%</div>
              </div>
            </div>

            <!-- Project Title -->
            <div class="section">
              <div class="section-title">Project Title</div>
              <p style="font-size: 15px; font-weight: 600; color: #1F2937; margin: 0;">
                ${proposal.title}
              </p>
            </div>

            <!-- Deliverables -->
            <div class="section">
              <div class="section-title">Deliverables</div>
              <ul>
                ${deliverablesList}
              </ul>
            </div>

            <!-- Cost Breakdown -->
            <div class="section">
              <div class="section-title">Cost Breakdown</div>
              <div class="cost-breakdown">
                <div class="cost-row">
                  <span class="cost-label">Estimated Project Cost:</span>
                  <span class="cost-value">${proposal.estimatedCost}</span>
                </div>
                <div class="cost-row">
                  <span class="cost-label">Profit Margin (3%):</span>
                  <span class="cost-value">${proposal.profitMargin}</span>
                </div>
                <div class="cost-row">
                  <span class="cost-label">Total Proposal Price:</span>
                  <span class="cost-value">${proposal.awardValue}</span>
                </div>
              </div>
            </div>

            <!-- Compliance Requirements -->
            <div class="section">
              <div class="section-title">Compliance & Certifications</div>
              <div>
                ${proposal.compliance.map((item) => `<div class="compliance-badge">${item}</div>`).join("")}
              </div>
            </div>

            <!-- Next Steps -->
            <div class="section">
              <div class="section-title">Next Steps</div>
              <p>
                Your proposal is ready for submission. Please review all details carefully and approve for submission to SAM.gov.
              </p>
              <p style="margin-top: 15px; font-size: 14px; color: #6B7280;">
                <strong>Important:</strong> This proposal is due today (${proposal.dueDate}). Please approve and submit immediately to meet the deadline.
              </p>
            </div>

            <!-- CTA Button -->
            <div style="text-align: center;">
              <a href="https://neutronx.bid/procurement" class="cta-button">Review & Approve Proposal</a>
            </div>

            <div class="divider"></div>

            <p style="font-size: 13px; color: #6B7280; margin-top: 20px;">
              This proposal was automatically generated by NeutronX AI based on the RFP analysis and your company's capabilities. All information is subject to your review and approval before submission.
            </p>
          </div>

          <!-- Footer -->
          <div class="footer">
            <p><strong>NeutronX AI — Autonomous Federal Bidding Platform</strong></p>
            <p>Bid ID: ${proposal.bidId}</p>
            <p>Generated: ${new Date().toLocaleString("en-US", { timeZone: "UTC" })} UTC</p>
            <p style="margin-top: 15px;">© 2026 NeutronX. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

function generateProposalText(proposal) {
  let text = `PROPOSAL SUBMISSION\n`;
  text += `${"=".repeat(70)}\n\n`;
  text += `Hi Christopher,\n\n`;
  text += `Your proposal has been generated and is ready for submission.\n\n`;

  text += `BID OVERVIEW\n`;
  text += `${"-".repeat(70)}\n`;
  text += `Solicitation Number: ${proposal.solicitation}\n`;
  text += `Agency: ${proposal.agency}\n`;
  text += `Award Value: ${proposal.awardValue}\n`;
  text += `Due Date: ${proposal.dueDate}\n`;
  text += `Timeline: ${proposal.timeline}\n`;
  text += `Win Probability: ${proposal.winProbability}%\n\n`;

  text += `PROJECT TITLE\n`;
  text += `${"-".repeat(70)}\n`;
  text += `${proposal.title}\n\n`;

  text += `DELIVERABLES\n`;
  text += `${"-".repeat(70)}\n`;
  proposal.deliverables.forEach((item) => {
    text += `• ${item}\n`;
  });
  text += `\n`;

  text += `COST BREAKDOWN\n`;
  text += `${"-".repeat(70)}\n`;
  text += `Estimated Project Cost: ${proposal.estimatedCost}\n`;
  text += `Profit Margin (3%): ${proposal.profitMargin}\n`;
  text += `Total Proposal Price: ${proposal.awardValue}\n\n`;

  text += `COMPLIANCE & CERTIFICATIONS\n`;
  text += `${"-".repeat(70)}\n`;
  proposal.compliance.forEach((item) => {
    text += `✓ ${item}\n`;
  });
  text += `\n`;

  text += `NEXT STEPS\n`;
  text += `${"-".repeat(70)}\n`;
  text += `Your proposal is ready for submission. Please review all details carefully\n`;
  text += `and approve for submission to SAM.gov.\n\n`;
  text += `IMPORTANT: This proposal is due today (${proposal.dueDate}).\n`;
  text += `Please approve and submit immediately to meet the deadline.\n\n`;

  text += `Review & Approve: https://neutronx.bid/procurement\n\n`;

  text += `This proposal was automatically generated by NeutronX AI based on the RFP\n`;
  text += `analysis and your company's capabilities. All information is subject to your\n`;
  text += `review and approval before submission.\n\n`;

  text += `${"-".repeat(70)}\n`;
  text += `NeutronX AI — Autonomous Federal Bidding Platform\n`;
  text += `Bid ID: ${proposal.bidId}\n`;
  text += `Generated: ${new Date().toLocaleString("en-US", { timeZone: "UTC" })} UTC\n`;
  text += `© 2026 NeutronX. All rights reserved.\n`;

  return text;
}

async function sendProposal() {
  console.log("📧 Sending sample proposal email via Resend...\n");

  try {
    const htmlContent = generateProposalHTML(proposal);
    const textContent = generateProposalText(proposal);

    const { data, error } = await resend.emails.send({
      from: "NeutronX AI <NXAI@NeutronX.co>",
      to: "chris@neutronx.co",
      subject: `🎯 Proposal Ready for Submission: ${proposal.solicitation} - Due Today`,
      html: htmlContent,
      text: textContent,
      replyTo: "support@neutronx.bid",
    });

    if (error) {
      console.error("❌ Error sending email:", error);
      process.exit(1);
    }

    console.log("✅ Email sent successfully!\n");
    console.log("📊 Email Details:");
    console.log(`   Message ID: ${data?.id}`);
    console.log(`   From: NXAI@NeutronX.co`);
    console.log(`   To: chris@neutronx.co`);
    console.log(`   Subject: 🎯 Proposal Ready for Submission: ${proposal.solicitation} - Due Today`);
    console.log(`   Bid ID: ${proposal.bidId}`);
    console.log(`   Solicitation: ${proposal.solicitation}`);
    console.log(`   Agency: ${proposal.agency}`);
    console.log(`   Award Value: ${proposal.awardValue}`);
    console.log(`   Due Date: ${proposal.dueDate}`);
    console.log(`   Win Probability: ${proposal.winProbability}%`);
    console.log(`   Sent: ${new Date().toLocaleString("en-US", { timeZone: "UTC" })} UTC\n`);

    console.log("📝 Proposal Summary:");
    console.log(`   Title: ${proposal.title}`);
    console.log(`   Company: ${proposal.company}`);
    console.log(`   Estimated Cost: ${proposal.estimatedCost}`);
    console.log(`   Timeline: ${proposal.timeline}`);
    console.log(`   Deliverables: ${proposal.deliverables.length} items`);
    console.log(`   Compliance Items: ${proposal.compliance.length} certifications\n`);

    console.log("✨ Proposal email delivered successfully!");
  } catch (error) {
    console.error("❌ Unexpected error:", error);
    process.exit(1);
  }
}

sendProposal();
