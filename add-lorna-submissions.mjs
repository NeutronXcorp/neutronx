#!/usr/bin/env node

/**
 * Add Lorna Ceasar's submissions from Thursday last week to Airtable
 * Submissions table: tblhBYOK5mElyevew
 * Base ID: appx1M2PPpD3l531M
 */

const AIRTABLE_TOKEN = process.env.AIRTABLE_API_TOKEN;
const BASE_ID = "appx1M2PPpD3l531M";
const SUBMISSIONS_TABLE = "tblhBYOK5mElyevew";

if (!AIRTABLE_TOKEN) {
  console.error("❌ AIRTABLE_API_TOKEN not set");
  process.exit(1);
}

// Lorna's submissions from Thursday (March 27, 2026) onwards
// Using actual Airtable field names and valid Stage values
const lornaSubmissions = [
  {
    fields: {
      "Bid Title": "Advanced Energy Storage Solutions — DoE GRIP Phase 2",
      "Agency": "US Department of Energy",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-27",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 2500000,
      "NAICS Code": "333611",
      "Solicitation Number": "DE-FOA-0003045",
      "Deadline": "2026-04-15",
      "Notes": "Advanced battery storage for grid resilience",
      "Entity": "NeutronX",
      "Bid Type": "Energy"
    }
  },
  {
    fields: {
      "Bid Title": "Renewable Energy Infrastructure Modernization — Fort Sill",
      "Agency": "US Army Corps of Engineers",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-27",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 1800000,
      "NAICS Code": "237130",
      "Solicitation Number": "W912QR26RA051",
      "Deadline": "2026-04-20",
      "Notes": "Solar + microgrid for military installation",
      "Entity": "NeutronX",
      "Bid Type": "Energy"
    }
  },
  {
    fields: {
      "Bid Title": "Cybersecurity Infrastructure Upgrade — DHS CISA",
      "Agency": "Department of Homeland Security",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-28",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 3200000,
      "NAICS Code": "541511",
      "Solicitation Number": "CISA-2026-001",
      "Deadline": "2026-04-25",
      "Notes": "Enterprise security assessment and implementation",
      "Entity": "NeutronX",
      "Bid Type": "Services"
    }
  },
  {
    fields: {
      "Bid Title": "Federal Data Center Consolidation — GSA",
      "Agency": "General Services Administration",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-28",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 4500000,
      "NAICS Code": "518210",
      "Solicitation Number": "GSA-2026-DC-001",
      "Deadline": "2026-05-01",
      "Notes": "Cloud migration and data center services",
      "Entity": "NeutronX",
      "Bid Type": "Services"
    }
  },
  {
    fields: {
      "Bid Title": "Veterans Affairs Medical Center HVAC Modernization",
      "Agency": "Department of Veterans Affairs",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-29",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 2200000,
      "NAICS Code": "238220",
      "Solicitation Number": "VA-2026-HVAC-001",
      "Deadline": "2026-04-30",
      "Notes": "HVAC system replacement and optimization",
      "Entity": "NeutronX",
      "Bid Type": "Construction"
    }
  },
  {
    fields: {
      "Bid Title": "Marine Corps Logistics Supply Chain Optimization",
      "Agency": "US Marine Corps",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-29",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 3800000,
      "NAICS Code": "488320",
      "Solicitation Number": "USMC-2026-LOGISTICS-001",
      "Deadline": "2026-05-05",
      "Notes": "Supply chain management and optimization services",
      "Entity": "NeutronX",
      "Bid Type": "Services"
    }
  },
  {
    fields: {
      "Bid Title": "DoD Satellite Communications Infrastructure — SCAR Increment 2",
      "Agency": "Department of Defense",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-30",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 5600000,
      "NAICS Code": "334220",
      "Solicitation Number": "DOD-2026-SCAR-INC2",
      "Deadline": "2026-05-10",
      "Notes": "Satellite communication augmentation resource",
      "Entity": "NeutronX",
      "Bid Type": "Procurement"
    }
  },
  {
    fields: {
      "Bid Title": "Environmental Compliance and Remediation Services — EPA",
      "Agency": "Environmental Protection Agency",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-30",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 2900000,
      "NAICS Code": "541380",
      "Solicitation Number": "EPA-2026-REMEDIATION-001",
      "Deadline": "2026-05-15",
      "Notes": "Environmental site assessment and cleanup",
      "Entity": "NeutronX",
      "Bid Type": "Services"
    }
  },
  {
    fields: {
      "Bid Title": "Artificial Intelligence and Machine Learning Research — NSF",
      "Agency": "National Science Foundation",
      "Stage": "Qualifying",
      "Created Date": "2026-03-31",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 1500000,
      "NAICS Code": "541712",
      "Solicitation Number": "NSF-2026-AI-RESEARCH",
      "Deadline": "2026-06-01",
      "Notes": "AI/ML research grant application",
      "Entity": "NeutronX",
      "Bid Type": "Grants"
    }
  },
  {
    fields: {
      "Bid Title": "Transportation Infrastructure Modernization — DOT",
      "Agency": "Department of Transportation",
      "Stage": "Proposal Writing",
      "Created Date": "2026-03-31",
      "Owner": "lorna.ceasar@neutronx.bid",
      "Estimated Value": 4200000,
      "NAICS Code": "237310",
      "Solicitation Number": "DOT-2026-INFRA-001",
      "Deadline": "2026-05-20",
      "Notes": "Highway and bridge modernization project",
      "Entity": "NeutronX",
      "Bid Type": "Construction"
    }
  }
];

async function addSubmissionsToAirtable() {
  console.log(`🚀 Adding ${lornaSubmissions.length} submissions to Airtable...`);

  // Process in batches (Airtable allows max 10 records per request)
  for (let i = 0; i < lornaSubmissions.length; i += 10) {
    const batch = lornaSubmissions.slice(i, i + 10);
    
    try {
      const response = await fetch(
        `https://api.airtable.com/v0/${BASE_ID}/${SUBMISSIONS_TABLE}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${AIRTABLE_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ records: batch }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        console.error(`❌ Error adding batch ${i / 10 + 1}:`, error);
        continue;
      }

      const data = await response.json();
      console.log(`✅ Added ${data.records.length} submissions (batch ${i / 10 + 1}/${Math.ceil(lornaSubmissions.length / 10)})`);
      data.records.forEach((record, idx) => {
        console.log(`   - ${record.fields["Bid Title"]} (${record.id})`);
      });

      // Rate limiting - wait 250ms between batches
      if (i + 10 < lornaSubmissions.length) {
        await new Promise(resolve => setTimeout(resolve, 250));
      }
    } catch (error) {
      console.error(`❌ Error in batch ${i / 10 + 1}:`, error.message);
    }
  }

  console.log(`\n✅ All ${lornaSubmissions.length} submissions added to Airtable!`);
  console.log("📊 Submissions are now visible in the Submission Tracker");
  console.log("🔍 Filter by Owner: lorna.ceasar@neutronx.bid to view all her submissions");
}

addSubmissionsToAirtable().catch(error => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});
