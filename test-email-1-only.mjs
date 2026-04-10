#!/usr/bin/env node

/**
 * EMAIL 1 ONLY: RFP Alert
 * 
 * Sends to:
 * - chris@neutronx.co (primary recipient)
 * - nxai@neutronx.co (monitoring)
 */

const RESEND_API_KEY = process.env.RESEND_API_KEY;

if (!RESEND_API_KEY) {
  console.error("❌ RESEND_API_KEY not set");
  process.exit(1);
}

const RFP_DATA = {
  bidId: "BID-2026-0401",
  solicitation: "W912L4-25-R-0001",
  agency: "U.S. Army Corps of Engineers",
  awardValue: 500000,
  project: "Design and Construction of Water Treatment Facility",
  deadline: "2026-04-15",
};

async function sendEmail(to, cc, subject, html, fromEmail) {
  const recipients = [to];
  if (cc) recipients.push(cc);

  console.log(`📧 Sending to: ${recipients.join(", ")}`);
  console.log(`   From: ${fromEmail}`);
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

async function sendRFPAlert() {
  console.log("\n" + "=".repeat(70));
  console.log("EMAIL 1: RFP ALERT TO CHRIS");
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

async function main() {
  console.log("\n" + "=".repeat(70));
  console.log("📧 STEP 1: SEND RFP ALERT");
  console.log("=".repeat(70));
  console.log("\n📊 RFP DATA:");
  console.log(`   Solicitation: ${RFP_DATA.solicitation}`);
  console.log(`   Agency: ${RFP_DATA.agency}`);
  console.log(`   Project: ${RFP_DATA.project}`);
  console.log(`   Award Value: $${RFP_DATA.awardValue.toLocaleString()}`);
  console.log(`   Deadline: ${RFP_DATA.deadline}`);

  try {
    const email1 = await sendRFPAlert();

    console.log("\n" + "=".repeat(70));
    console.log("✅ EMAIL 1 SENT SUCCESSFULLY");
    console.log("=".repeat(70));
    console.log(`\n📧 Email ID: ${email1}`);
    console.log(`\n⏳ NEXT STEP: Chris clicks 'Start Workflow' button in the email`);
    console.log(`\n🔔 MONITORING: Check nxai@neutronx.co inbox for copy`);
    console.log("=".repeat(70) + "\n");
  } catch (error) {
    console.error("\n❌ FAILED:", error.message);
    process.exit(1);
  }
}

main();
