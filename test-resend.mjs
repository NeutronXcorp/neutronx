import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
console.log("RESEND_API_KEY configured:", !!apiKey);
console.log("API Key starts with:", apiKey?.substring(0, 10) + "...");

const resend = new Resend(apiKey);

// Test sending to self
const { data, error } = await resend.emails.send({
  from: "onboarding@resend.dev",
  to: "delivered@resend.dev",
  subject: "Test Email",
  html: "<h1>Test</h1><p>This is a test email</p>",
});

console.log("\nResend Response:");
console.log("Error:", error);
console.log("Data:", data);
