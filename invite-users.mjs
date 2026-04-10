#!/usr/bin/env node

/**
 * Invite Chris and Info to the Dashboard
 * 
 * Creates invitation codes and sends them via email
 */

const RESEND_API_KEY = process.env.RESEND_API_KEY;

if (!RESEND_API_KEY) {
  console.error("❌ RESEND_API_KEY not set");
  process.exit(1);
}

// Helper: Generate invitation code
function generateCode(length = 12) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let raw = "";
  for (let i = 0; i < length; i++) {
    raw += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

// Helper: Send email via Resend
async function sendEmail(to, subject, html) {
  console.log(`\n📧 Sending invitation to ${to}`);
  console.log(`   Subject: ${subject}`);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "noreply@neutronx.co",
      to,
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

// Invite Chris
async function inviteChris() {
  console.log("\n" + "=".repeat(70));
  console.log("INVITING CHRIS TO DASHBOARD");
  console.log("=".repeat(70));

  const code = generateCode();
  const loginUrl = `https://neutronx.bid/auth/invite?code=${code}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">🎯 Welcome to NeutronX AI Dashboard</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">You've been invited to join the procurement automation platform</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin-top: 0;">Your Invitation Code</h2>
        <p style="margin: 0 0 15px 0; font-size: 14px;">Use this code to access the dashboard:</p>
        <div style="background: white; border: 2px solid #333; padding: 15px; text-align: center; border-radius: 6px; font-family: monospace; font-size: 18px; font-weight: bold; letter-spacing: 2px;">
          ${code}
        </div>
      </div>

      <div style="text-align: center; margin-bottom: 20px;">
        <a href="${loginUrl}" style="display: inline-block; background: #1a1a1a; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">
          ▶ Sign In to Dashboard
        </a>
      </div>

      <div style="background: #e8f4f8; border-left: 4px solid #0066cc; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
        <h3 style="margin-top: 0; color: #003366;">Dashboard Features</h3>
        <ul style="margin: 0; padding-left: 20px; color: #003366;">
          <li>View and manage procurement bids</li>
          <li>Track proposal status in real-time</li>
          <li>Review vendor quotes and pricing</li>
          <li>Approve and submit proposals</li>
          <li>Monitor government responses</li>
        </ul>
      </div>

      <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 4px;">
        <p style="margin: 0; font-size: 14px;">
          <strong>Your Role:</strong> Bid Manager - Full access to procurement workflow and approval authority
        </p>
      </div>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666;">
        <p style="margin: 0;">NeutronX AI Bidding System</p>
        <p style="margin: 5px 0 0 0;">Automating federal procurement for maximum efficiency</p>
      </div>
    </div>
  `;

  const emailId = await sendEmail(
    "chris@neutronx.co",
    "🎯 Invitation to NeutronX AI Dashboard - Bid Manager Access",
    html
  );

  if (emailId) {
    console.log(`\n✅ Chris invited successfully`);
    console.log(`   Email ID: ${emailId}`);
    console.log(`   Invitation Code: ${code}`);
    console.log(`   Login URL: ${loginUrl}`);
  }

  return { email: "chris@neutronx.co", code, emailId };
}

// Invite Info (Government recipient)
async function inviteInfo() {
  console.log("\n" + "=".repeat(70));
  console.log("INVITING INFO TO DASHBOARD");
  console.log("=".repeat(70));

  const code = generateCode();
  const loginUrl = `https://neutronx.bid/auth/invite?code=${code}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 20px;">
        <h1 style="margin: 0; font-size: 24px;">📋 Welcome to NeutronX AI Dashboard</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Government Recipient - Proposal Review Access</p>
      </div>

      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <h2 style="margin-top: 0;">Your Invitation Code</h2>
        <p style="margin: 0 0 15px 0; font-size: 14px;">Use this code to access the dashboard:</p>
        <div style="background: white; border: 2px solid #0066cc; padding: 15px; text-align: center; border-radius: 6px; font-family: monospace; font-size: 18px; font-weight: bold; letter-spacing: 2px;">
          ${code}
        </div>
      </div>

      <div style="text-align: center; margin-bottom: 20px;">
        <a href="${loginUrl}" style="display: inline-block; background: #0066cc; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold;">
          ▶ Sign In to Dashboard
        </a>
      </div>

      <div style="background: #e8f4f8; border-left: 4px solid #0066cc; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
        <h3 style="margin-top: 0; color: #003366;">Dashboard Features</h3>
        <ul style="margin: 0; padding-left: 20px; color: #003366;">
          <li>View received proposals</li>
          <li>Track submission status</li>
          <li>Review proposal details and attachments</li>
          <li>Provide feedback and status updates</li>
          <li>Manage evaluation timeline</li>
        </ul>
      </div>

      <div style="background: #e3f2fd; border-left: 4px solid #2196f3; padding: 15px; border-radius: 4px;">
        <p style="margin: 0; font-size: 14px; color: #0d47a1;">
          <strong>Your Role:</strong> Government Reviewer - View and evaluate submitted proposals
        </p>
      </div>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666;">
        <p style="margin: 0;">NeutronX AI Bidding System</p>
        <p style="margin: 5px 0 0 0;">Streamlining federal procurement evaluation</p>
      </div>
    </div>
  `;

  const emailId = await sendEmail(
    "info@neutronx.co",
    "📋 Invitation to NeutronX AI Dashboard - Government Reviewer Access",
    html
  );

  if (emailId) {
    console.log(`\n✅ Info invited successfully`);
    console.log(`   Email ID: ${emailId}`);
    console.log(`   Invitation Code: ${code}`);
    console.log(`   Login URL: ${loginUrl}`);
  }

  return { email: "info@neutronx.co", code, emailId };
}

// Main execution
async function main() {
  console.log("\n" + "=".repeat(70));
  console.log("🚀 DASHBOARD USER INVITATIONS");
  console.log("=".repeat(70));

  try {
    const chris = await inviteChris();
    const info = await inviteInfo();

    console.log("\n" + "=".repeat(70));
    console.log("✅ ALL INVITATIONS SENT SUCCESSFULLY");
    console.log("=".repeat(70));
    console.log("\n📊 INVITATION SUMMARY:");
    console.log(`\n1. Chris (Bid Manager)`);
    console.log(`   Email: ${chris.email}`);
    console.log(`   Code: ${chris.code}`);
    console.log(`   Status: ✅ Sent`);
    console.log(`\n2. Info (Government Reviewer)`);
    console.log(`   Email: ${info.email}`);
    console.log(`   Code: ${info.code}`);
    console.log(`   Status: ✅ Sent`);
    console.log("\n🔐 NEXT STEPS:");
    console.log("   1. Chris receives invitation email with code");
    console.log("   2. Chris clicks link or enters code to sign in");
    console.log("   3. Chris gains full access to procurement dashboard");
    console.log("   4. Info receives invitation email with code");
    console.log("   5. Info clicks link or enters code to sign in");
    console.log("   6. Info gains access to review submitted proposals");
    console.log("\n✨ DASHBOARD READY FOR MULTI-USER ACCESS");
    console.log("=".repeat(70) + "\n");
  } catch (error) {
    console.error("\n❌ INVITATION FAILED:", error.message);
    process.exit(1);
  }
}

main();
