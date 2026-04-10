import dotenv from 'dotenv';
dotenv.config();

const AIRTABLE_BASE_ID = "appx1M2PPpD3l531M";
const AIRTABLE_TOKEN = process.env.AIRTABLE_API_TOKEN;
const VENDORS_TABLE = "tbltId3OQkggNh2rf";

async function fetchAllVendors() {
  let allRecords = [];
  let offset = 0;
  
  while (true) {
    const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${VENDORS_TABLE}?pageSize=100&offset=${offset}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
    });
    const data = await response.json();
    
    if (!data.records || data.records.length === 0) break;
    
    allRecords = allRecords.concat(data.records);
    
    if (!data.offset) break;
    offset = data.offset;
  }
  
  console.log(`\n=== NEUTRON X AI VENDOR DATABASE ===\n`);
  console.log(`Total Vendors: ${allRecords.length}\n`);
  
  allRecords.forEach((record, idx) => {
    const f = record.fields;
    console.log(`${idx + 1}. ${f["Company Name"] || "N/A"}`);
    console.log(`   Contact: ${f["Contact Name"] || "N/A"} | ${f["Email"] || "N/A"}`);
    console.log(`   Phone: ${f["Phone"] || "N/A"}`);
    console.log(`   Category: ${f["Category"] || "N/A"}`);
    console.log(`   Specialties: ${f["Specialties"] || "N/A"}`);
    console.log(`   Rating: ${f["Rating"] || "N/A"}/5 | SAM Registered: ${f["SAM Registered"] ? "Yes" : "No"}`);
    console.log(`   CAGE Code: ${f["CAGE Code"] || "N/A"}`);
    console.log(`   Win Rate: ${f["Win Rate"] ? (f["Win Rate"] * 100).toFixed(1) + "%" : "N/A"}`);
    console.log(`   Total Quotes: ${f["Total Quotes Submitted"] || 0}`);
    console.log(`   Last Used: ${f["Last Used"] || "N/A"}`);
    console.log(`   Status: ${f["Status"] || "N/A"}`);
    console.log();
  });
}

fetchAllVendors().catch(console.error);
