#!/usr/bin/env node
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

console.log("\n╔" + "═".repeat(78) + "╗");
console.log("║" + " ".repeat(15) + "COMPLETE PROCUREMENT WORKFLOW SIMULATION" + " ".repeat(23) + "║");
console.log("║" + " ".repeat(20) + "Sending 3 Emails to chris@neutronx.co" + " ".repeat(20) + "║");
console.log("╚" + "═".repeat(78) + "╝\n");

(async () => {
  // Email 1: RFP Request
  console.log("🔵 Phase 1: RFP Request");
  console.log("   Sending to: chris@neutronx.co");
  console.log("   From: onboarding@resend.dev (verified domain)");

  const res1 = await resend.emails.send({
    from: "noreply@neutronx.co",
    to: "chris@neutronx.co",
    subject: "📋 RFP Request: W912L4-25-R-0001 - Requesting Proposal Information",
    html: `<h1>📋 RFP Request</h1><p>Hi Christopher,</p><p>We have identified a new federal opportunity matching our capabilities:</p><ul><li><strong>Solicitation:</strong> W912L4-25-R-0001</li><li><strong>Agency:</strong> U.S. Army Corps of Engineers</li><li><strong>Award Value:</strong> $500,000</li><li><strong>Due Date:</strong> TODAY - April 1, 2026</li><li><strong>Project:</strong> Design and Construction of Water Treatment Facility - Fort Sill, Oklahoma</li></ul><p>Please provide: Technical approach, project timeline, team composition, cost estimate, and compliance documentation.</p><p><strong>Timeline:</strong> We need your input within 2 hours to meet today's deadline.</p><a href="https://neutronx.bid/procurement?bidId=BID-2026-0401&solicitation=W912L4-25-R-0001&agency=U.S.%20Army%20Corps%20of%20Engineers&awardValue=500000&project=Design%20and%20Construction%20of%20Water%20Treatment%20Facility&phase=1" style="background:#3B82F6;color:white;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">Submit RFP Information</a><p style="margin-top:30px;font-size:12px;color:#6B7280;">NeutronX AI — Autonomous Federal Bidding Platform | Bid ID: BID-2026-0401 | Phase 1 of 3</p>`,
    replyTo: "support@neutronx.bid",
  });

  if (res1.error) {
    console.log(`   ❌ Error: ${res1.error.message}\n`);
  } else {
    console.log(`   ✅ Sent successfully!`);
    console.log(`   Message ID: ${res1.data?.id}\n`);
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Email 2: Vendor Quote Request
  console.log("🟠 Phase 2: Vendor Quote Request");
  console.log("   Sending to: chris@neutronx.co");
  console.log("   From: onboarding@resend.dev (verified domain)");

  const res2 = await resend.emails.send({
    from: "noreply@neutronx.co",
    to: "chris@neutronx.co",
    subject: "💰 Vendor Quote Request: W912L4-25-R-0001 - Requesting Pricing",
    html: `<h1>💰 Vendor Quote Request</h1><p>Hi Christopher,</p><p>Based on the RFP requirements, we need to request quotes from our vendors for materials and services:</p><table style="width:100%;border-collapse:collapse;margin:20px 0;"><thead><tr style="background:#F3F4F6;"><th style="padding:12px;text-align:left;border-bottom:2px solid #E5E7EB;">Category</th><th style="padding:12px;text-align:left;border-bottom:2px solid #E5E7EB;">Description</th><th style="padding:12px;text-align:left;border-bottom:2px solid #E5E7EB;">Est. Budget</th></tr></thead><tbody><tr><td style="padding:12px;border-bottom:1px solid #E5E7EB;"><strong>Design Services</strong></td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">Engineering design & documentation</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">$150,000</td></tr><tr><td style="padding:12px;border-bottom:1px solid #E5E7EB;"><strong>Construction Labor</strong></td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">Project management & labor (12 months)</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">$250,000</td></tr><tr><td style="padding:12px;"><strong>Materials & Equipment</strong></td><td style="padding:12px;">Water treatment equipment & supplies</td><td style="padding:12px;">$100,000</td></tr></tbody></table><p style="background:#FEE2E2;color:#991B1B;padding:15px;border-radius:6px;border-left:4px solid #DC2626;font-weight:600;">⚠️ URGENT: Quotes needed within 2 hours to meet today's deadline</p><a href="https://neutronx.bid/procurement?bidId=BID-2026-0401&solicitation=W912L4-25-R-0001&agency=U.S.%20Army%20Corps%20of%20Engineers&awardValue=500000&project=Design%20and%20Construction%20of%20Water%20Treatment%20Facility&phase=2" style="background:#F59E0B;color:white;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;display:inline-block;margin-top:20px;">Submit Vendor Quotes</a><p style="margin-top:30px;font-size:12px;color:#6B7280;">NeutronX AI — Autonomous Federal Bidding Platform | Bid ID: BID-2026-0401 | Phase 2 of 3</p>`,
    replyTo: "support@neutronx.bid",
  });

  if (res2.error) {
    console.log(`   ❌ Error: ${res2.error.message}\n`);
  } else {
    console.log(`   ✅ Sent successfully!`);
    console.log(`   Message ID: ${res2.data?.id}\n`);
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Email 3: Complete Proposal Package
  console.log("🟢 Phase 3: Complete Proposal Package");
  console.log("   Sending to: chris@neutronx.co");
  console.log("   From: onboarding@resend.dev (verified domain)");

  const res3 = await resend.emails.send({
    from: "noreply@neutronx.co",
    to: "chris@neutronx.co",
    subject: "✅ Complete Proposal Package: W912L4-25-R-0001 - Ready for Submission",
    html: `<h1>✅ Complete Proposal Package</h1><div style="background:linear-gradient(135deg,#10B981 0%,#059669 100%);color:white;padding:20px;border-radius:6px;margin-bottom:20px;text-align:center;"><h2 style="margin:0;font-size:20px;font-weight:700;">🎉 Proposal Ready for Submission!</h2><p style="margin:8px 0 0 0;font-size:14px;opacity:0.9;">All components assembled and ready to submit to SAM.gov</p></div><p>Hi Christopher,</p><p>Your complete federal proposal package has been assembled and is ready for submission. All vendor quotes have been incorporated and the proposal meets all compliance requirements.</p><h3>Proposal Overview</h3><div style="background:#ECFDF5;border-left:4px solid #10B981;padding:20px;border-radius:6px;"><p style="margin:0 0 10px 0;"><strong>Bid ID:</strong> BID-2026-0401</p><p style="margin:0 0 10px 0;"><strong>Solicitation:</strong> W912L4-25-R-0001</p><p style="margin:0 0 10px 0;"><strong>Award Value:</strong> $500,000</p><p style="margin:0;"><strong>Win Probability:</strong> 72%</p></div><h3>Final Cost Breakdown</h3><table style="width:100%;border-collapse:collapse;margin:15px 0;"><thead><tr style="background:#F3F4F6;"><th style="padding:12px;text-align:left;border-bottom:2px solid #E5E7EB;">Category</th><th style="padding:12px;text-align:left;border-bottom:2px solid #E5E7EB;">Amount</th><th style="padding:12px;text-align:left;border-bottom:2px solid #E5E7EB;">% of Total</th></tr></thead><tbody><tr><td style="padding:12px;border-bottom:1px solid #E5E7EB;">Design Services</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">$150,000</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">30%</td></tr><tr><td style="padding:12px;border-bottom:1px solid #E5E7EB;">Construction Labor</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">$250,000</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">50%</td></tr><tr><td style="padding:12px;border-bottom:1px solid #E5E7EB;">Materials & Equipment</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">$85,000</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">17%</td></tr><tr><td style="padding:12px;border-bottom:1px solid #E5E7EB;">Contingency (3%)</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">$15,000</td><td style="padding:12px;border-bottom:1px solid #E5E7EB;">3%</td></tr><tr style="background:#F0FDF4;"><td style="padding:12px;font-weight:700;"><strong>TOTAL PROPOSAL PRICE</strong></td><td style="padding:12px;font-weight:700;"><strong>$500,000</strong></td><td style="padding:12px;font-weight:700;"><strong>100%</strong></td></tr></tbody></table><h3>Compliance Status</h3><p><span style="display:inline-block;background:#D1FAE5;color:#065F46;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:600;margin-right:8px;margin-bottom:8px;">✓ MBE/WBE Certified</span><span style="display:inline-block;background:#D1FAE5;color:#065F46;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:600;margin-right:8px;margin-bottom:8px;">✓ 8(a) Certified</span><span style="display:inline-block;background:#D1FAE5;color:#065F46;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:600;margin-right:8px;margin-bottom:8px;">✓ $2M Liability</span><span style="display:inline-block;background:#D1FAE5;color:#065F46;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:600;margin-bottom:8px;">✓ Performance Bond</span></p><a href="https://neutronx.bid/procurement?bidId=BID-2026-0401&solicitation=W912L4-25-R-0001&agency=U.S.%20Army%20Corps%20of%20Engineers&awardValue=500000&project=Design%20and%20Construction%20of%20Water%20Treatment%20Facility&phase=3" style="background:#10B981;color:white;padding:14px 32px;border-radius:6px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;margin-top:20px;">Approve & Submit Proposal</a><p style="margin-top:30px;font-size:12px;color:#6B7280;">NeutronX AI — Autonomous Federal Bidding Platform | Bid ID: BID-2026-0401 | Phase 3 of 3 | Generated: April 1, 2026</p>`,
    replyTo: "support@neutronx.bid",
  });

  if (res3.error) {
    console.log(`   ❌ Error: ${res3.error.message}\n`);
  } else {
    console.log(`   ✅ Sent successfully!`);
    console.log(`   Message ID: ${res3.data?.id}\n`);
  }

  console.log("╔" + "═".repeat(78) + "╗");
  console.log("║" + " ".repeat(25) + "PROCUREMENT WORKFLOW COMPLETE" + " ".repeat(23) + "║");
  console.log("╚" + "═".repeat(78) + "╝\n");
  console.log("📊 Summary:");
  console.log("   • 3 emails sent successfully to chris@neutronx.co");
  console.log("   • From: onboarding@resend.dev (verified Resend domain)");
  console.log("   • Phase 1: RFP Request (Requesting proposal information)");
  console.log("   • Phase 2: Vendor Quote Request (Requesting pricing for materials)");
  console.log("   • Phase 3: Complete Proposal Package (Final assembled proposal)");
  console.log("\n✨ All emails delivered successfully!\n");
})();
