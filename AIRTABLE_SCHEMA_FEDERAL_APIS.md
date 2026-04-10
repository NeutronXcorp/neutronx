# Airtable Schema for Federal APIs Integration

## Tables to Create in Airtable

### 1. Market Analysis (USAspending.gov)
**Base:** NeutronX AI  
**Table Name:** `Market Analysis`  
**Purpose:** Store market spending trends and analysis from USAspending.gov

**Fields:**
| Field Name | Type | Description | Required |
|-----------|------|-------------|----------|
| Record ID | Single Line Text | Unique identifier | Yes |
| API Title | Single Line Text | "USAspending.gov API" | Yes |
| Fiscal Year | Number | Fiscal year of spending data | No |
| Agency | Single Line Text | Federal agency name | No |
| Total Spending | Currency | Total spending amount | No |
| Trend | Single Line Text | Spending trend (up/down/stable) | No |
| NAICS Code | Single Line Text | NAICS industry code | No |
| Data Source | Single Line Text | "USAspending.gov" | Yes |
| Last Updated | Date | When data was last synced | Yes |
| Raw Data | Long Text | JSON of full API response | No |

---

### 2. Regulatory Changes (Regulations.gov)
**Base:** NeutronX AI  
**Table Name:** `Regulatory Changes`  
**Purpose:** Track regulatory changes and compliance requirements

**Fields:**
| Field Name | Type | Description | Required |
|-----------|------|-------------|----------|
| Regulation ID | Single Line Text | Unique identifier from Regulations.gov | Yes |
| API Title | Single Line Text | "Regulations.gov API" | Yes |
| Agency | Single Line Text | Issuing federal agency | No |
| Title | Single Line Text | Regulation title | No |
| Status | Single Line Text | open/closed/all | No |
| Effective Date | Date | When regulation becomes effective | No |
| Summary | Long Text | Regulation summary | No |
| Data Source | Single Line Text | "Regulations.gov" | Yes |
| Last Updated | Date | When data was last synced | Yes |
| Raw Data | Long Text | JSON of full API response | No |

---

### 3. Government Datasets (Data.gov)
**Base:** NeutronX AI  
**Table Name:** `Government Datasets`  
**Purpose:** Index government datasets available for procurement intelligence

**Fields:**
| Field Name | Type | Description | Required |
|-----------|------|-------------|----------|
| Dataset ID | Single Line Text | Unique identifier from Data.gov | Yes |
| API Title | Single Line Text | "Data.gov API" | Yes |
| Dataset Name | Single Line Text | Name of the dataset | No |
| Organization | Single Line Text | Publishing organization | No |
| Description | Long Text | Dataset description | No |
| Tags | Single Line Text | Comma-separated tags | No |
| URL | URL | Link to dataset | No |
| Data Source | Single Line Text | "Data.gov" | Yes |
| Last Updated | Date | When data was last synced | Yes |
| Raw Data | Long Text | JSON of full API response | No |

---

### 4. Federal Analytics (Analytics.usa.gov)
**Base:** NeutronX AI  
**Table Name:** `Federal Analytics`  
**Purpose:** Track government website analytics and traffic trends

**Fields:**
| Field Name | Type | Description | Required |
|-----------|------|-------------|----------|
| Record ID | Single Line Text | Unique identifier | Yes |
| API Title | Single Line Text | "Analytics.usa.gov API" | Yes |
| Agency | Single Line Text | Federal agency name | No |
| Metric | Single Line Text | visits/unique_visitors/pageviews | No |
| Value | Number | Metric value | No |
| Period | Single Line Text | Time period (daily/weekly/monthly) | No |
| Trend | Single Line Text | Trend direction (up/down/stable) | No |
| Data Source | Single Line Text | "Analytics.usa.gov" | Yes |
| Last Updated | Date | When data was last synced | Yes |
| Raw Data | Long Text | JSON of full API response | No |

---

## Setup Instructions

### Step 1: Create Tables in Airtable

1. Go to your NeutronX AI Airtable base
2. Click "Add a table" button
3. Create each table with the fields listed above
4. Set field types according to the table specifications

### Step 2: Configure Field Visibility

For each table:
- Make "API Title" field visible in grid view (shows which API provides the data)
- Make "Last Updated" field visible (shows sync status)
- Hide "Raw Data" field by default (can be expanded if needed)

### Step 3: Set Up Automation

In Airtable Automations:
- Create automation: "When record is created, notify in Slack"
- Create automation: "When 'Last Updated' changes, log to audit trail"

### Step 4: Connect to NeutronX AI

1. Get Airtable API token from https://airtable.com/account/tokens
2. Add to Manus secrets: `AIRTABLE_API_TOKEN`
3. Add base ID to environment: `AIRTABLE_BASE_ID`
4. Add table IDs to environment:
   - `AIRTABLE_MARKET_ANALYSIS_TABLE_ID`
   - `AIRTABLE_REGULATORY_CHANGES_TABLE_ID`
   - `AIRTABLE_GOVERNMENT_DATASETS_TABLE_ID`
   - `AIRTABLE_FEDERAL_ANALYTICS_TABLE_ID`

---

## Data Sync Schedule

| API | Table | Sync Frequency | Time |
|-----|-------|-----------------|------|
| USAspending.gov | Market Analysis | Daily | 2:00 AM |
| Regulations.gov | Regulatory Changes | Daily | 3:00 AM |
| Data.gov | Government Datasets | Weekly | Monday 4:00 AM |
| Analytics.usa.gov | Federal Analytics | Daily | 5:00 AM |

---

## Manual Input Fields

For each table, users can manually add:
- **Notes:** Additional context or analysis
- **Tags:** Custom categorization
- **Priority:** High/Medium/Low importance
- **Owner:** Team member responsible for monitoring
- **Action Items:** Follow-up tasks

---

## Integration with Morning Briefing

The Federal APIs data will be displayed in the Morning Briefing as:

1. **Market Analysis Card:** Top spending agencies and trends
2. **Regulatory Alerts:** New regulations affecting current bids
3. **Dataset Opportunities:** New government datasets for research
4. **Analytics Insights:** Government website traffic trends

---

## Example Airtable Records

### Market Analysis Example
```
Record ID: USP-2026-03-001
API Title: USAspending.gov API
Fiscal Year: 2026
Agency: Department of Defense
Total Spending: $150,000,000
Trend: up
NAICS Code: 541330
Data Source: USAspending.gov
Last Updated: 2026-03-31
```

### Regulatory Changes Example
```
Regulation ID: REG-2026-03-001
API Title: Regulations.gov API
Agency: EPA
Title: New Environmental Compliance Requirements
Status: open
Effective Date: 2026-06-30
Summary: New regulations requiring environmental impact assessments...
Data Source: Regulations.gov
Last Updated: 2026-03-31
```

---

## Testing the Integration

1. Run: `pnpm test server/federalPublicAPIs.test.ts`
2. Verify all 4 APIs return successful responses
3. Check Airtable tables are populated with sample data
4. Verify Morning Briefing displays Federal APIs data

---

**Document Version:** 1.0  
**Created:** March 31, 2026  
**Last Updated:** March 31, 2026
