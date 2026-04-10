import dotenv from 'dotenv';

dotenv.config();

const AIRTABLE_BASE_ID = "appx1M2PPpD3l531M";
const AIRTABLE_TOKEN = process.env.AIRTABLE_API_TOKEN;
const VENDORS_TABLE = "tbltId3OQkggNh2rf";

async function checkVendorFields() {
  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${VENDORS_TABLE}?pageSize=1`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
  });
  const data = await response.json();
  if (data.records && data.records[0]) {
    console.log("First vendor record fields:");
    console.log(JSON.stringify(data.records[0].fields, null, 2));
  }
}

checkVendorFields().catch(console.error);
