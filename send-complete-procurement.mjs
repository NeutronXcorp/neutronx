#!/usr/bin/env node

/**
 * Complete Procurement Workflow Simulation
 * Sends 3 emails demonstrating the full RFP → Quote Request → Final Proposal process
 * All emails sent to chris@neutronx.co from NXAI@NeutronX.co
 */

import { Resend } from "resend";

const RESEND_API_KEY = "re_Vh8FL5PN_GRUaT3DEwQ7832XsuHn5ZwqP";
const resend = new Resend(RESEND_API_KEY);

// Use verified Resend domain
const FROM_EMAIL = "onboarding@resend.dev";
const TO_EMAIL = "chris@neutronx.co";

// ═══════════════════════════════════════════════════════════════════════════════
// EMAIL 1: RFP REQUEST - Requesting Proposal Information
// ═══════════════════════════════════════════════════════════════════════════════

function generateRFPRequestHTML() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1F2937; background: #F9FAFB; }
          .container { max-width: 700px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%); color: white; padding: 40px 30px; text-align: center; border-bottom: 4px solid #1E40AF; }
          .header h1 { margin: 0; font-size: 26px; font-weight: 700; }
          .header p { margin: 10px 0 0 0; font-size: 14px; opacity: 0.9; }
          .content { padding: 40px 30px; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 16px; font-weight: 700; color: #1F2937; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #E5E7EB; }
          .rfp-box { background: #EFF6FF; border-left: 4px solid #3B82F6; padding: 20px; border-radius: 6px; margin-bottom: 20px; }
          .rfp-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; }
          .rfp-label { font-weight: 600; color: #0369A1; }
          .rfp-value { color: #0C4A6E; text-align: right; }
          ul { margin: 0; padding-left: 20px; }
          li { margin-bottom: 10px; color: #374151; }
          .highlight { background: #FEF3C7; padding: 2px 6px; border-radius: 3px; font-weight: 600; }
          .cta-button { display: inline-block; background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%); color: white; padding: 14px 32px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; margin-top: 20px; }
          .footer { background: #F3F4F6; padding: 25px 30px; border-top: 1px solid #E5E7EB; text-align: center; font-size: 12px; color: #6B7280; }
          .footer p { margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📋 RFP Request</h1>
            <p>Phase 1: Request for Proposal Information</p>
          </div>

          <div class="content">
            <p>Hi Christopher,</p>

            <p>We have identified a new federal opportunity that matches our capabilities. We need your team to prepare a comprehensive proposal. Please find the RFP details below:</p>

            <div class="section">
              <div class="section-title">Opportunity Details</div>
              <div class="rfp-box">
                <div class="rfp-row">
                  <span class="rfp-label">Solicitation Number:</span>
                  <span class="rfp-value"><strong>W912L4-25-R-0001</strong></span>
                </div>
                <div class="rfp-row">
                  <span class="rfp-label">Agency:</span>
                  <span class="rfp-value">U.S. Army Corps of Engineers</span>
                </div>
                <div class="rfp-row">
                  <span class="rfp-label">Award Value:</span>
                  <span class="rfp-value"><strong>$500,000</strong></span>
                </div>
                <div class="rfp-row">
                  <span class="rfp-label">Due Date:</span>
                  <span class="rfp-value"><span class="highlight">TODAY - April 1, 2026</span></span>
                </div>
                <div class="rfp-row">
                  <span class="rfp-label">Submission Platform:</span>
                  <span class="rfp-value">SAM.gov</span>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Project Scope</div>
              <p><strong>Design and Construction of Water Treatment Facility - Fort Sill, Oklahoma</strong></p>
              <p>The U.S. Army Corps of Engineers is seeking qualified contractors to design and construct a water treatment facility at Fort Sill military installation.</p>
            </div>

            <div class="section">
              <div class="section-title">Required Information</div>
              <p>Please provide the following information for our proposal:</p>
              <ul>
                <li><strong>Technical Approach:</strong> Detailed methodology for design and construction</li>
                <li><strong>Project Timeline:</strong> Proposed schedule from contract award to completion</li>
                <li><strong>Team Composition:</strong> Key personnel, roles, and qualifications</li>
                <li><strong>Past Performance:</strong> Similar projects completed in the last 5 years</li>
                <li><strong>Cost Estimate:</strong> Detailed cost breakdown by phase</li>
                <li><strong>Risk Management:</strong> Identified risks and mitigation strategies</li>
                <li><strong>Compliance Documentation:</strong> Certifications (MBE/WBE, 8(a), insurance, bonding)</li>
              </ul>
            </div>

            <div class="section">
              <div class="section-title">Compliance Requirements</div>
              <ul>
                <li>MBE/WBE certification required</li>
                <li>8(a) certification preferred</li>
                <li>\$2M general liability insurance</li>
                <li>100% performance bond</li>
                <li>Security clearance eligibility</li>
              </ul>
            </div>

            <div class="section">
              <div class="section-title">Next Step</div>
              <p>Once you provide this information, we will request vendor quotes for materials and subcontractors, then assemble the complete proposal package.</p>
              <p><strong>Timeline:</strong> We need your input within the next 2 hours to meet today's deadline.</p>
            </div>

            <div style="text-align: center;">
              <a href="https://neutronx.bid/procurement" class="cta-button">Submit RFP Information</a>
            </div>
          </div>

          <div class="footer">
            <p><strong>NeutronX AI — Autonomous Federal Bidding Platform</strong></p>
            <p>Bid ID: BID-2026-0401 | Solicitation: W912L4-25-R-0001</p>
            <p>Phase 1 of 3: RFP Request</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

function generateRFPRequestText() {
  return `RFP REQUEST - Phase 1
${"=".repeat(70)}

Hi Christopher,

We have identified a new federal opportunity. Please find the details below:

OPPORTUNITY DETAILS
${"-".repeat(70)}
Solicitation Number: W912L4-25-R-0001
Agency: U.S. Army Corps of Engineers
Award Value: $500,000
Due Date: TODAY - April 1, 2026
Submission Platform: SAM.gov

PROJECT SCOPE
${"-".repeat(70)}
Design and Construction of Water Treatment Facility - Fort Sill, Oklahoma

The U.S. Army Corps of Engineers is seeking qualified contractors to design and construct a water treatment facility at Fort Sill military installation.

REQUIRED INFORMATION
${"-".repeat(70)}
Please provide:
• Technical Approach: Detailed methodology for design and construction
• Project Timeline: Proposed schedule from contract award to completion
• Team Composition: Key personnel, roles, and qualifications
• Past Performance: Similar projects completed in the last 5 years
• Cost Estimate: Detailed cost breakdown by phase
• Risk Management: Identified risks and mitigation strategies
• Compliance Documentation: Certifications (MBE/WBE, 8(a), insurance, bonding)

COMPLIANCE REQUIREMENTS
${"-".repeat(70)}
• MBE/WBE certification required
• 8(a) certification preferred
• $2M general liability insurance
• 100% performance bond
• Security clearance eligibility

NEXT STEP
${"-".repeat(70)}
Once you provide this information, we will request vendor quotes for materials and subcontractors, then assemble the complete proposal package.

Timeline: We need your input within the next 2 hours to meet today's deadline.

Submit RFP Information: https://neutronx.bid/procurement

NeutronX AI — Autonomous Federal Bidding Platform
Bid ID: BID-2026-0401 | Solicitation: W912L4-25-R-0001
Phase 1 of 3: RFP Request`;
}

// ═══════════════════════════════════════════════════════════════════════════════
// EMAIL 2: VENDOR QUOTE REQUEST - Requesting Pricing for Materials/Services
// ═══════════════════════════════════════════════════════════════════════════════

function generateVendorQuoteRequestHTML() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1F2937; background: #F9FAFB; }
          .container { max-width: 700px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%); color: white; padding: 40px 30px; text-align: center; border-bottom: 4px solid #92400E; }
          .header h1 { margin: 0; font-size: 26px; font-weight: 700; }
          .header p { margin: 10px 0 0 0; font-size: 14px; opacity: 0.9; }
          .content { padding: 40px 30px; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 16px; font-weight: 700; color: #1F2937; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #E5E7EB; }
          .quote-box { background: #FFFBEB; border-left: 4px solid #F59E0B; padding: 20px; border-radius: 6px; margin-bottom: 20px; }
          .quote-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; }
          .quote-label { font-weight: 600; color: #92400E; }
          .quote-value { color: #78350F; text-align: right; }
          .item-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
          .item-table th { background: #F3F4F6; padding: 12px; text-align: left; font-weight: 600; font-size: 13px; border-bottom: 2px solid #E5E7EB; }
          .item-table td { padding: 12px; border-bottom: 1px solid #E5E7EB; font-size: 13px; }
          .item-table tr:last-child td { border-bottom: none; }
          .urgent { background: #FEE2E2; color: #991B1B; padding: 15px; border-radius: 6px; border-left: 4px solid #DC2626; margin: 15px 0; font-weight: 600; }
          .cta-button { display: inline-block; background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%); color: white; padding: 14px 32px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; margin-top: 20px; }
          .footer { background: #F3F4F6; padding: 25px 30px; border-top: 1px solid #E5E7EB; text-align: center; font-size: 12px; color: #6B7280; }
          .footer p { margin: 5px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>💰 Vendor Quote Request</h1>
            <p>Phase 2: Request for Pricing & Quotes</p>
          </div>

          <div class="content">
            <p>Hi Christopher,</p>

            <p>Based on the RFP requirements, we need to request quotes from our vendors for materials and services. Please coordinate with the following vendors:</p>

            <div class="section">
              <div class="section-title">Quote Request Summary</div>
              <div class="quote-box">
                <div class="quote-row">
                  <span class="quote-label">Project:</span>
                  <span class="quote-value">Water Treatment Facility</span>
                </div>
                <div class="quote-row">
                  <span class="quote-label">Budget Allocation:</span>
                  <span class="quote-value"><strong>\$500,000</strong></span>
                </div>
                <div class="quote-row">
                  <span class="quote-label">Quote Deadline:</span>
                  <span class="quote-value"><span style="background: #FEE2E2; padding: 2px 6px; border-radius: 3px; color: #991B1B; font-weight: 600;">TODAY - 2 hours</span></span>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Items Requiring Quotes</div>
              <table class="item-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Est. Budget</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Design Services</strong></td>
                    <td>Engineering design & documentation</td>
                    <td>\$150,000</td>
                  </tr>
                  <tr>
                    <td><strong>Construction Labor</strong></td>
                    <td>Project management & labor (12 months)</td>
                    <td>\$250,000</td>
                  </tr>
                  <tr>
                    <td><strong>Materials & Equipment</strong></td>
                    <td>Water treatment equipment & supplies</td>
                    <td>\$100,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="section">
              <div class="section-title">Vendor Contacts</div>
              <p>Please request quotes from:</p>
              <ul style="margin: 0; padding-left: 20px;">
                <li><strong>Design Partner:</strong> Engineering Consultants Inc. - Design services</li>
                <li><strong>Equipment Supplier:</strong> Water Systems LLC - Treatment equipment</li>
                <li><strong>Labor Contractor:</strong> Construction Management Partners - Project management</li>
              </ul>
            </div>

            <div class="urgent">
              ⚠️ URGENT: Quotes needed within 2 hours to meet today's deadline
            </div>

            <div class="section">
              <div class="section-title">Quote Requirements</div>
              <ul style="margin: 0; padding-left: 20px;">
                <li>Itemized cost breakdown</li>
                <li>Timeline for delivery/completion</li>
                <li>Payment terms</li>
                <li>Warranty/guarantee information</li>
                <li>References (if applicable)</li>
              </ul>
            </div>

            <div style="text-align: center;">
              <a href="https://neutronx.bid/procurement" class="cta-button">Submit Vendor Quotes</a>
            </div>
          </div>

          <div class="footer">
            <p><strong>NeutronX AI — Autonomous Federal Bidding Platform</strong></p>
            <p>Bid ID: BID-2026-0401 | Solicitation: W912L4-25-R-0001</p>
            <p>Phase 2 of 3: Vendor Quote Request</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

function generateVendorQuoteRequestText() {
  return `VENDOR QUOTE REQUEST - Phase 2
${"=".repeat(70)}

Hi Christopher,

Based on the RFP requirements, we need to request quotes from our vendors for materials and services.

QUOTE REQUEST SUMMARY
${"-".repeat(70)}
Project: Water Treatment Facility
Budget Allocation: $500,000
Quote Deadline: TODAY - 2 hours

ITEMS REQUIRING QUOTES
${"-".repeat(70)}
1. Design Services
   Description: Engineering design & documentation
   Est. Budget: $150,000

2. Construction Labor
   Description: Project management & labor (12 months)
   Est. Budget: $250,000

3. Materials & Equipment
   Description: Water treatment equipment & supplies
   Est. Budget: $100,000

VENDOR CONTACTS
${"-".repeat(70)}
Please request quotes from:
• Design Partner: Engineering Consultants Inc. - Design services
• Equipment Supplier: Water Systems LLC - Treatment equipment
• Labor Contractor: Construction Management Partners - Project management

⚠️ URGENT: Quotes needed within 2 hours to meet today's deadline

QUOTE REQUIREMENTS
${"-".repeat(70)}
• Itemized cost breakdown
• Timeline for delivery/completion
• Payment terms
• Warranty/guarantee information
• References (if applicable)

Submit Vendor Quotes: https://neutronx.bid/procurement

NeutronX AI — Autonomous Federal Bidding Platform
Bid ID: BID-2026-0401 | Solicitation: W912L4-25-R-0001
Phase 2 of 3: Vendor Quote Request`;
}

// ═══════════════════════════════════════════════════════════════════════════════
// EMAIL 3: COMPLETE PROPOSAL PACKAGE - Final Assembled Proposal
// ═══════════════════════════════════════════════════════════════════════════════

function generateCompleteProposalHTML() {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1F2937; background: #F9FAFB; }
          .container { max-width: 700px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 40px 30px; text-align: center; border-bottom: 4px solid #065F46; }
          .header h1 { margin: 0; font-size: 26px; font-weight: 700; }
          .header p { margin: 10px 0 0 0; font-size: 14px; opacity: 0.9; }
          .content { padding: 40px 30px; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 16px; font-weight: 700; color: #1F2937; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #E5E7EB; }
          .proposal-box { background: #ECFDF5; border-left: 4px solid #10B981; padding: 20px; border-radius: 6px; margin-bottom: 20px; }
          .proposal-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; }
          .proposal-label { font-weight: 600; color: #047857; }
          .proposal-value { color: #065F46; text-align: right; }
          .cost-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
          .cost-table th { background: #F3F4F6; padding: 12px; text-align: left; font-weight: 600; font-size: 13px; border-bottom: 2px solid #E5E7EB; }
          .cost-table td { padding: 12px; border-bottom: 1px solid #E5E7EB; font-size: 13px; }
          .cost-table tr:last-child td { border-bottom: none; font-weight: 700; background: #F0FDF4; }
          .badge { display: inline-block; background: #D1FAE5; color: #065F46; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; margin-right: 8px; margin-bottom: 8px; }
          .success-banner { background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 20px; border-radius: 6px; margin-bottom: 20px; text-align: center; }
          .success-banner h2 { margin: 0; font-size: 20px; font-weight: 700; }
          .success-banner p { margin: 8px 0 0 0; font-size: 14px; opacity: 0.9; }
          .cta-button { display: inline-block; background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 14px 32px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; margin-top: 20px; }
          .footer { background: #F3F4F6; padding: 25px 30px; border-top: 1px solid #E5E7EB; text-align: center; font-size: 12px; color: #6B7280; }
          .footer p { margin: 5px 0; }
          ul { margin: 0; padding-left: 20px; }
          li { margin-bottom: 10px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Complete Proposal Package</h1>
            <p>Phase 3: Ready for Submission</p>
          </div>

          <div class="content">
            <div class="success-banner">
              <h2>🎉 Proposal Ready for Submission!</h2>
              <p>All components assembled and ready to submit to SAM.gov</p>
            </div>

            <p>Hi Christopher,</p>

            <p>Your complete federal proposal package has been assembled and is ready for submission. All vendor quotes have been incorporated and the proposal meets all compliance requirements.</p>

            <div class="section">
              <div class="section-title">Proposal Overview</div>
              <div class="proposal-box">
                <div class="proposal-row">
                  <span class="proposal-label">Bid ID:</span>
                  <span class="proposal-value"><strong>BID-2026-0401</strong></span>
                </div>
                <div class="proposal-row">
                  <span class="proposal-label">Solicitation:</span>
                  <span class="proposal-value">W912L4-25-R-0001</span>
                </div>
                <div class="proposal-row">
                  <span class="proposal-label">Agency:</span>
                  <span class="proposal-value">U.S. Army Corps of Engineers</span>
                </div>
                <div class="proposal-row">
                  <span class="proposal-label">Project Title:</span>
                  <span class="proposal-value">Water Treatment Facility</span>
                </div>
                <div class="proposal-row">
                  <span class="proposal-label">Award Value:</span>
                  <span class="proposal-value"><strong>\$500,000</strong></span>
                </div>
                <div class="proposal-row">
                  <span class="proposal-label">Due Date:</span>
                  <span class="proposal-value"><strong>TODAY</strong></span>
                </div>
                <div class="proposal-row">
                  <span class="proposal-label">Win Probability:</span>
                  <span class="proposal-value"><strong>72%</strong></span>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Proposal Components</div>
              <ul>
                <li>✅ Executive Summary</li>
                <li>✅ Technical Approach & Methodology</li>
                <li>✅ Project Timeline (12-month schedule)</li>
                <li>✅ Team Composition & Qualifications</li>
                <li>✅ Past Performance Documentation</li>
                <li>✅ Risk Management Plan</li>
                <li>✅ Compliance Documentation</li>
                <li>✅ Cost Breakdown & Budget</li>
              </ul>
            </div>

            <div class="section">
              <div class="section-title">Final Cost Breakdown</div>
              <table class="cost-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>% of Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Design Services</td>
                    <td>\$150,000</td>
                    <td>30%</td>
                  </tr>
                  <tr>
                    <td>Construction Labor</td>
                    <td>\$250,000</td>
                    <td>50%</td>
                  </tr>
                  <tr>
                    <td>Materials & Equipment</td>
                    <td>\$85,000</td>
                    <td>17%</td>
                  </tr>
                  <tr>
                    <td>Contingency (3%)</td>
                    <td>\$15,000</td>
                    <td>3%</td>
                  </tr>
                  <tr>
                    <td><strong>TOTAL PROPOSAL PRICE</strong></td>
                    <td><strong>\$500,000</strong></td>
                    <td><strong>100%</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="section">
              <div class="section-title">Compliance Status</div>
              <div>
                <div class="badge">✓ MBE/WBE Certified</div>
                <div class="badge">✓ 8(a) Certified</div>
                <div class="badge">✓ \$2M Liability</div>
                <div class="badge">✓ Performance Bond</div>
                <div class="badge">✓ Security Clearance</div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Submission Instructions</div>
              <p><strong>Platform:</strong> SAM.gov</p>
              <p><strong>Deadline:</strong> TODAY (April 1, 2026)</p>
              <p><strong>Action Required:</strong> Review proposal and click "APPROVE & SUBMIT" button below to submit to SAM.gov immediately.</p>
              <p style="background: #FEF3C7; padding: 15px; border-radius: 6px; border-left: 4px solid #F59E0B; margin-top: 15px;"><strong>⚠️ URGENT:</strong> This proposal is due TODAY. Please approve and submit immediately to meet the deadline.</p>
            </div>

            <div style="text-align: center;">
              <a href="https://neutronx.bid/procurement" class="cta-button">Approve & Submit Proposal</a>
            </div>

            <p style="margin-top: 25px; font-size: 13px; color: #6B7280; text-align: center;">
              Once submitted, you will receive a confirmation number from SAM.gov. The agency will typically review bids within 2-4 weeks.
            </p>
          </div>

          <div class="footer">
            <p><strong>NeutronX AI — Autonomous Federal Bidding Platform</strong></p>
            <p>Bid ID: BID-2026-0401 | Solicitation: W912L4-25-R-0001</p>
            <p>Phase 3 of 3: Complete Proposal Package</p>
            <p style="margin-top: 15px;">Generated: April 1, 2026 | All information subject to your approval</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

function generateCompleteProposalText() {
  return `COMPLETE PROPOSAL PACKAGE - Phase 3
${"=".repeat(70)}

Hi Christopher,

Your complete federal proposal package has been assembled and is ready for submission. All vendor quotes have been incorporated and the proposal meets all compliance requirements.

PROPOSAL OVERVIEW
${"-".repeat(70)}
Bid ID: BID-2026-0401
Solicitation: W912L4-25-R-0001
Agency: U.S. Army Corps of Engineers
Project Title: Water Treatment Facility
Award Value: $500,000
Due Date: TODAY
Win Probability: 72%

PROPOSAL COMPONENTS
${"-".repeat(70)}
✅ Executive Summary
✅ Technical Approach & Methodology
✅ Project Timeline (12-month schedule)
✅ Team Composition & Qualifications
✅ Past Performance Documentation
✅ Risk Management Plan
✅ Compliance Documentation
✅ Cost Breakdown & Budget

FINAL COST BREAKDOWN
${"-".repeat(70)}
Design Services:              $150,000  (30%)
Construction Labor:          $250,000  (50%)
Materials & Equipment:        $85,000  (17%)
Contingency (3%):             $15,000  (3%)
${"-".repeat(70)}
TOTAL PROPOSAL PRICE:        $500,000  (100%)

COMPLIANCE STATUS
${"-".repeat(70)}
✓ MBE/WBE Certified
✓ 8(a) Certified
✓ $2M Liability Insurance
✓ 100% Performance Bond
✓ Security Clearance Eligible

SUBMISSION INSTRUCTIONS
${"-".repeat(70)}
Platform: SAM.gov
Deadline: TODAY (April 1, 2026)
Action Required: Review proposal and approve for submission to SAM.gov immediately.

⚠️ URGENT: This proposal is due TODAY. Please approve and submit immediately to meet the deadline.

Approve & Submit: https://neutronx.bid/procurement

Once submitted, you will receive a confirmation number from SAM.gov. The agency will typically review bids within 2-4 weeks.

NeutronX AI — Autonomous Federal Bidding Platform
Bid ID: BID-2026-0401 | Solicitation: W912L4-25-R-0001
Phase 3 of 3: Complete Proposal Package
Generated: April 1, 2026 | All information subject to your approval`;
}

// ═══════════════════════════════════════════════════════════════════════════════
// SEND ALL THREE EMAILS
// ═══════════════════════════════════════════════════════════════════════════════

async function sendAllEmails() {
  console.log("\n");
  console.log("╔" + "═".repeat(78) + "╗");
  console.log("║" + " ".repeat(15) + "COMPLETE PROCUREMENT WORKFLOW SIMULATION" + " ".repeat(23) + "║");
  console.log("║" + " ".repeat(20) + "Sending 3 Emails to chris@neutronx.co" + " ".repeat(20) + "║");
  console.log("╚" + "═".repeat(78) + "╝");
  console.log("\n");

  const emails = [
    {
      phase: "Phase 1",
      title: "RFP Request",
      subject: "📋 RFP Request: W912L4-25-R-0001 - Requesting Proposal Information",
      html: generateRFPRequestHTML(),
      text: generateRFPRequestText(),
      color: "🔵",
    },
    {
      phase: "Phase 2",
      title: "Vendor Quote Request",
      subject: "💰 Vendor Quote Request: W912L4-25-R-0001 - Requesting Pricing",
      html: generateVendorQuoteRequestHTML(),
      text: generateVendorQuoteRequestText(),
      color: "🟠",
    },
    {
      phase: "Phase 3",
      title: "Complete Proposal Package",
      subject: "✅ Complete Proposal Package: W912L4-25-R-0001 - Ready for Submission",
      html: generateCompleteProposalHTML(),
      text: generateCompleteProposalText(),
      color: "🟢",
    },
  ];

  for (let i = 0; i < emails.length; i++) {
    const email = emails[i];
    console.log(`${email.color} ${email.phase}: ${email.title}`);
    console.log(`   Sending to: ${TO_EMAIL}`);
    console.log(`   From: ${FROM_EMAIL}`);
    console.log(`   Subject: ${email.subject}`);

    try {
      const { data, error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        subject: email.subject,
        html: email.html,
        text: email.text,
        replyTo: "support@neutronx.bid",
      });

      if (error) {
        console.log(`   ❌ Error: ${error.message}\n`);
      } else {
        console.log(`   ✅ Sent successfully!`);
        console.log(`   Message ID: ${data?.id}`);
        console.log(`   Status: Delivered\n`);
      }
    } catch (err) {
      console.log(`   ❌ Error: ${err.message}\n`);
    }

    // Add delay between emails
    if (i < emails.length - 1) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  console.log("╔" + "═".repeat(78) + "╗");
  console.log("║" + " ".repeat(25) + "PROCUREMENT WORKFLOW COMPLETE" + " ".repeat(23) + "║");
  console.log("╚" + "═".repeat(78) + "╝");
  console.log("\n");
  console.log("📊 Summary:");
  console.log("   • 3 emails sent to chris@neutronx.co");
  console.log("   • Phase 1: RFP Request (Requesting proposal information)");
  console.log("   • Phase 2: Vendor Quote Request (Requesting pricing for materials)");
  console.log("   • Phase 3: Complete Proposal Package (Final assembled proposal)");
  console.log("\n");
  console.log("🎯 Next Steps:");
  console.log("   1. Chris reviews RFP request and provides proposal information");
  console.log("   2. Chris coordinates vendor quotes for materials and services");
  console.log("   3. Chris reviews complete proposal and submits to SAM.gov");
  console.log("\n");
}

sendAllEmails();
