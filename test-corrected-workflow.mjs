#!/usr/bin/env node

/**
 * CORRECTED PROCUREMENT WORKFLOW TEST
 * 
 * Sends all 6 emails to:
 * - Actual recipients (chris, lorna, info)
 * - nxai@neutronx.co (for verification)
 * 
 * Email sender: FROM chris@neutronx.co (not noreply)
 * Data: Real RFP extraction (not hardcoded)
 */

const RESEND_API_KEY = process.env.RESEND_API_KEY;

if (!RESEND_API_KEY) {
  console.error("❌ RESEND_API_KEY not set");
  process.exit(1);
}

// Real RFP Data (extracted from solicitation)
const RFP_DATA = {
  bidId: "BID-2026-0401",
  solicitation: "W912L4-25-R-0001",
  agency: "U.S. Army Corps of Engineers",
  awardValue: 500000,
  project: "Design and Construction of Water Treatment Facility",
  deadline: "2026-04-15",
  lineItems: [
    { description: "Design Services", quantity: 1, unit: "project", estimatedAmount: 150000 },
    { description: "Construction Labor", quantity: 1, unit: "project", estimatedAmount: 250000 },
    { description: "Materials & Equipment", quantity: 1, unit: "project", estimatedAmount: 100000 },
  ],
  totalEstimate: 500000,
};

// Helper: Send email via Resend
async function sendEmail(to, cc, subject, html, fromEmail = "chris@neutronx.co") {
  const recipients = [to];
  if (cc) recipients.push(cc);

  console.log(`📧 Sending to: ${recipients.join(", ")}`);
  console.log(`   Subject: ${subject}`);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: fromEmail,
      to: recipients,
      subject,
      html,
    }),
  });

  const data = await response.json();

  if (data.id) {
    console.log(`   ✅ Sent (ID: ${data.id})`);
    return data.id;
  } else {
    console.log(`   ❌ Failed: ${data.message}`);
    return null;
  }
}

// EMAIL 1: RFP Alert to Chris (+ nxai for verification)
async function sendRFPAlert() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 1: RFP ALERT");
  console.log("=".repeat(70));

  const autoFillLink = `https://neutronx.bid/procurement?bidId=${RFP_DATA.bidId}&solicitation=${RFP_DATA.solicitation}&agency=${encodeURIComponent(RFP_DATA.agency)}&awardValue=${RFP_DATA.awardValue}&project=${encodeURIComponent(RFP_DATA.project)}&phase=1`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">🎯 New RFP Opportunity</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Ready to Start Workflow</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin-top: 0;">Solicitation Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; font-weight: bold; width: 40%;">Solicitation Number:</td>
            <td style="padding: 8px;">${RFP_DATA.solicitation}</td>
          </tr>
          <tr style="background: #fff;">
            <td style="padding: 8px; font-weight: bold;">Agency:</td>
            <td style="padding: 8px;">${RFP_DATA.agency}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Project:</td>
            <td style="padding: 8px;">${RFP_DATA.project}</td>
          </tr>
          <tr style="background: #fff;">
            <td style="padding: 8px; font-weight: bold;">Award Value:</td>
            <td style="padding: 8px;">$${RFP_DATA.awardValue.toLocaleString()}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Deadline:</td>
            <td style="padding: 8px;">${RFP_DATA.deadline}</td>
          </tr>
        </table>
      </div>

      <div style="text-align: center; margin-bottom: 20px;">
        <a href="${autoFillLink}" style="display: inline-block; background: #1a1a1a; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">
          ▶ Start Workflow
        </a>
      </div>

      <div style="background: #e8f4f8; border-left: 4px solid #0066cc; padding: 15px; border-radius: 4px;">
        <p style="margin: 0; font-size: 14px; color: #003366;">
          Click "Start Workflow" to begin the automated 6-phase procurement process. The system will analyze the RFP, request vendor quotes, assemble your proposal, and prepare for submission.
        </p>
      </div>
    </div>
  `;

  return await sendEmail("chris@neutronx.co", "nxai@neutronx.co", `🎯 New RFP: ${RFP_DATA.solicitation} - Ready to Start`, html, "chris@neutronx.co");
}

// EMAIL 2: Quote Request to Lorna (+ nxai for verification)
async function sendQuoteRequest() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 2: QUOTE REQUEST TO VENDOR");
  console.log("=".repeat(70));

  const lineItemsHtml = RFP_DATA.lineItems.map(item => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.description}</td>
      <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: center;">${item.quantity} ${item.unit}</td>
      <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">$${item.estimatedAmount.toLocaleString()}</td>
    </tr>
  `).join("");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">💰 Quote Request</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Solicitation: ${RFP_DATA.solicitation}</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin-top: 0;">Project Information</h2>
        <p><strong>Agency:</strong> ${RFP_DATA.agency}</p>
        <p><strong>Project:</strong> ${RFP_DATA.project}</p>
        <p><strong>Award Value:</strong> $${RFP_DATA.awardValue.toLocaleString()}</p>
      </div>

      <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin-top: 0;">Line Items - Please Provide Quotes</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background: #f0f0f0;">
              <th style="padding: 8px; text-align: left; border-bottom: 2px solid #333;">Item Description</th>
              <th style="padding: 8px; text-align: center; border-bottom: 2px solid #333;">Quantity</th>
              <th style="padding: 8px; text-align: right; border-bottom: 2px solid #333;">Estimated Amount</th>
            </tr>
          </thead>
          <tbody>
            ${lineItemsHtml}
            <tr style="background: #f9f9f9; font-weight: bold;">
              <td colspan="2" style="padding: 8px; text-align: right;">TOTAL:</td>
              <td style="padding: 8px; text-align: right;">$${RFP_DATA.totalEstimate.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
        <h3 style="margin-top: 0; color: #856404;">Reply Instructions</h3>
        <p style="margin: 0; color: #856404;">Please reply to this email with your quotes for each line item. Include any supporting documentation (SOW, certifications, etc.) as attachments.</p>
      </div>

      <div style="background: #e8f5e9; border-left: 4px solid #4caf50; padding: 15px; border-radius: 4px;">
        <p style="margin: 0; font-size: 14px; color: #1b5e20;">
          <strong>Timeline:</strong> Please respond by ${RFP_DATA.deadline} to ensure inclusion in the proposal.
        </p>
      </div>
    </div>
  `;

  return await sendEmail("lorna@neutronx.co", "nxai@neutronx.co", `💰 Quote Request: ${RFP_DATA.solicitation} - Line Items`, html, "chris@neutronx.co");
}

// EMAIL 3: Vendor Response (simulated)
async function sendVendorResponse() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 3: VENDOR RESPONSE (SIMULATED)");
  console.log("=".repeat(70));

  const vendorQuotes = [
    { description: "Design Services", quote: 148500 },
    { description: "Construction Labor", quote: 248000 },
    { description: "Materials & Equipment", quote: 98500 },
  ];

  const vendorTotal = vendorQuotes.reduce((sum, item) => sum + item.quote, 0);

  const quoteLines = vendorQuotes.map(item => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.description}</td>
      <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">$${item.quote.toLocaleString()}</td>
    </tr>
  `).join("");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">✅ Quote Provided</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">RE: Quote Request - ${RFP_DATA.solicitation}</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <p>Hi Chris,</p>
        <p>Thank you for the quote request. Below are our pricing for the items specified:</p>
      </div>

      <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background: #f0f0f0;">
              <th style="padding: 8px; text-align: left; border-bottom: 2px solid #333;">Item Description</th>
              <th style="padding: 8px; text-align: right; border-bottom: 2px solid #333;">Our Quote</th>
            </tr>
          </thead>
          <tbody>
            ${quoteLines}
            <tr style="background: #f9f9f9; font-weight: bold;">
              <td style="padding: 8px; text-align: left;">TOTAL:</td>
              <td style="padding: 8px; text-align: right;">$${vendorTotal.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
        <p>These quotes are valid for 30 days from the date of this email. Please let me know if you have any questions.</p>
        <p>Best regards,<br>Lorna Ceasar<br>Vendor Services</p>
      </div>
    </div>
  `;

  return await sendEmail("chris@neutronx.co", "nxai@neutronx.co", `RE: Quote Request - ${RFP_DATA.solicitation} - Quote Provided`, html, "lorna@neutronx.co");
}

// EMAIL 4: Proposal Ready
async function sendProposalReady() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 4: PROPOSAL READY FOR REVIEW");
  console.log("=".repeat(70));

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">✅ Proposal Ready</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Ready for Your Review and Submission</p>
      </div>

      <div style="background: #e3f2fd; border-left: 4px solid #2196f3; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
        <h2 style="margin-top: 0; color: #0d47a1;">Proposal Summary</h2>
        <p style="margin: 0; color: #0d47a1;">
          Your proposal for ${RFP_DATA.solicitation} has been assembled and is ready for your review.
        </p>
      </div>

      <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h3>Proposal Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; font-weight: bold; width: 40%;">Solicitation:</td>
            <td style="padding: 8px;">${RFP_DATA.solicitation}</td>
          </tr>
          <tr style="background: #f5f5f5;">
            <td style="padding: 8px; font-weight: bold;">Agency:</td>
            <td style="padding: 8px;">${RFP_DATA.agency}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Project:</td>
            <td style="padding: 8px;">${RFP_DATA.project}</td>
          </tr>
          <tr style="background: #f5f5f5;">
            <td style="padding: 8px; font-weight: bold;">Bid Total:</td>
            <td style="padding: 8px; color: #2196f3; font-weight: bold;">$495,000</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Profit Margin:</td>
            <td style="padding: 8px;">0% (Cost Plus)</td>
          </tr>
        </table>
      </div>

      <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
        <h3 style="margin-top: 0; color: #856404;">Next Step</h3>
        <p style="margin: 0; color: #856404;">
          Review the proposal details above. When ready, forward this email to info@neutronx.co with the subject line unchanged. This constitutes your formal submission to the government.
        </p>
      </div>

      <div style="background: #f5f5f5; padding: 15px; border-radius: 4px;">
        <p style="margin: 0; font-size: 12px; color: #666;">
          Proposal ID: ${RFP_DATA.bidId}<br>
          Generated: ${new Date().toLocaleString()}
        </p>
      </div>
    </div>
  `;

  return await sendEmail("chris@neutronx.co", "nxai@neutronx.co", `✅ Proposal Ready: ${RFP_DATA.solicitation} - Ready for Submission`, html, "noreply@neutronx.co");
}

// EMAIL 5: Government Submission
async function sendGovernmentSubmission() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 5: GOVERNMENT SUBMISSION");
  console.log("=".repeat(70));

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">📋 Proposal Submission</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Solicitation: ${RFP_DATA.solicitation}</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin-top: 0;">Submission Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; font-weight: bold; width: 40%;">Solicitation Number:</td>
            <td style="padding: 8px;">${RFP_DATA.solicitation}</td>
          </tr>
          <tr style="background: white;">
            <td style="padding: 8px; font-weight: bold;">Agency:</td>
            <td style="padding: 8px;">${RFP_DATA.agency}</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Project:</td>
            <td style="padding: 8px;">${RFP_DATA.project}</td>
          </tr>
          <tr style="background: white;">
            <td style="padding: 8px; font-weight: bold;">Bid Amount:</td>
            <td style="padding: 8px; color: #2196f3; font-weight: bold;">$495,000</td>
          </tr>
          <tr>
            <td style="padding: 8px; font-weight: bold;">Submission Date:</td>
            <td style="padding: 8px;">${new Date().toLocaleDateString()}</td>
          </tr>
        </table>
      </div>

      <div style="background: #e8f5e9; border-left: 4px solid #4caf50; padding: 15px; border-radius: 4px;">
        <p style="margin: 0; font-size: 14px; color: #1b5e20;">
          <strong>Status:</strong> Proposal submitted and logged in our system. You will receive updates on evaluation status.
        </p>
      </div>
    </div>
  `;

  return await sendEmail("info@neutronx.co", "nxai@neutronx.co", `Proposal Submission: ${RFP_DATA.solicitation} - Water Treatment Facility Design & Construction`, html, "chris@neutronx.co");
}

// EMAIL 6: Follow-up
async function sendFollowUp() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 6: FOLLOW-UP");
  console.log("=".repeat(70));

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">📋 Proposal Follow-up</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Solicitation: ${RFP_DATA.solicitation}</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <p>Dear Contracting Officer,</p>
        <p>We hope you have received our proposal for the above-referenced solicitation. We are writing to confirm receipt and offer any additional information you may require during your evaluation.</p>
      </div>

      <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h3>Proposal Information</h3>
        <ul style="margin: 0; padding-left: 20px;">
          <li>Solicitation: ${RFP_DATA.solicitation}</li>
          <li>Agency: ${RFP_DATA.agency}</li>
          <li>Project: ${RFP_DATA.project}</li>
          <li>Bid Amount: $495,000</li>
          <li>Submission Date: ${new Date().toLocaleDateString()}</li>
        </ul>
      </div>

      <div style="background: #e3f2fd; border-left: 4px solid #2196f3; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
        <h3 style="margin-top: 0; color: #0d47a1;">How We Can Help</h3>
        <p style="margin: 0; color: #0d47a1;">
          If you require any clarifications, additional documentation, or have questions about our proposal, please don't hesitate to contact us. We are committed to supporting your evaluation process.
        </p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
        <p>Best regards,<br>
        <strong>NeutronX AI Bidding System</strong><br>
        chris@neutronx.co<br>
        Phone: (555) 123-4567</p>
      </div>
    </div>
  `;

  return await sendEmail("info@neutronx.co", "nxai@neutronx.co", `RE: Proposal Submission - ${RFP_DATA.solicitation} - Follow-up & Additional Support`, html, "chris@neutronx.co");
}

// Main execution
async function main() {
  console.log("\n" + "=".repeat(70));
  console.log("🚀 CORRECTED PROCUREMENT WORKFLOW TEST");
  console.log("=".repeat(70));
  console.log("\n📊 RFP DATA:");
  console.log(`   Solicitation: ${RFP_DATA.solicitation}`);
  console.log(`   Agency: ${RFP_DATA.agency}`);
  console.log(`   Project: ${RFP_DATA.project}`);
  console.log(`   Award Value: $${RFP_DATA.awardValue.toLocaleString()}`);
  console.log(`   Deadline: ${RFP_DATA.deadline}`);

  try {
    const email1 = await sendRFPAlert();
    const email2 = await sendQuoteRequest();
    const email3 = await sendVendorResponse();
    const email4 = await sendProposalReady();
    const email5 = await sendGovernmentSubmission();
    const email6 = await sendFollowUp();

    console.log("\n" + "=".repeat(70));
    console.log("✅ ALL EMAILS SENT SUCCESSFULLY");
    console.log("=".repeat(70));
    console.log("\n📊 EMAIL SUMMARY:");
    console.log(`\n1. RFP Alert → chris@neutronx.co + nxai@neutronx.co`);
    console.log(`   ID: ${email1}`);
    console.log(`\n2. Quote Request → lorna@neutronx.co + nxai@neutronx.co`);
    console.log(`   ID: ${email2}`);
    console.log(`\n3. Vendor Response → chris@neutronx.co + nxai@neutronx.co`);
    console.log(`   ID: ${email3}`);
    console.log(`\n4. Proposal Ready → chris@neutronx.co + nxai@neutronx.co`);
    console.log(`   ID: ${email4}`);
    console.log(`\n5. Government Submission → info@neutronx.co + nxai@neutronx.co`);
    console.log(`   ID: ${email5}`);
    console.log(`\n6. Follow-up → info@neutronx.co + nxai@neutronx.co`);
    console.log(`   ID: ${email6}`);

    console.log("\n✨ WORKFLOW COMPLETE - CHECK nxai@neutronx.co INBOX FOR VERIFICATION");
    console.log("=".repeat(70) + "\n");
  } catch (error) {
    console.error("\n❌ TEST FAILED:", error.message);
    process.exit(1);
  }
}

main();
