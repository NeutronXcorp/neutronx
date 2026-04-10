# NeutronX AI — Complete API Integrations & Configuration

**Last Updated:** April 1, 2026  
**Version:** BP V2.4  
**Status:** Production Ready

---

## Overview

NeutronX AI integrates with 15+ external APIs and services to provide autonomous federal bidding capabilities. All integrations are configured through environment variables and Airtable as the central data hub.

---

## Core APIs

### 1. **Airtable** (Primary Data Hub)
**Purpose:** Central repository for all business data  
**Status:** ✅ Active  
**Base ID:** `appx1M2PPpD3l531M`  
**API Token:** `AIRTABLE_API_TOKEN` (environment variable)

**Tables (24 total):**
| Table Name | Table ID | Purpose |
|---|---|---|
| Opportunities | `tblTfbs7oDYbxGIca` | Federal bid opportunities |
| Bids | `tblhBYOK5mElyevew` | Bid submissions and tracking |
| Team Members | `tblEAfe440abCEB1G` | Team roster with roles and entities |
| Opportunities Pipeline | `tbl7hWjlW3NwyyqbI` | Bid pipeline stages |
| Vertical Tracker | `tbl2Wrw9fRJRydqra` | Industry vertical tracking |
| State Programs | `tblWh405egR6xSW0X` | State-level opportunities |
| Subcontracting Targets | `tblfWNUvQ5Zp7P1Uj` | Subcontracting goals |
| SAM Public API | `tblelpjLncu7RWEiQ` | SAM.gov data sync |
| NAICS Strategy | `tbl9yGFkddiYcX94F` | NAICS code strategy |
| Approvals | `tblkudUQBJWxVTX3s` | Approval workflows |
| Alerts | `tblR0HmIWlCN7vIoM` | System alerts |
| Actions | `tblhs0t2fJOeyFiRz` | Action items |
| Grants | `tbl61oIzLyskllkwP` | Grant opportunities |
| Meetings | `tblS3QItER7tNyfWO` | Meeting records |
| Teaming Partners | `tblSSWCGYUzkgt3UJ` | Partner network |
| Market Intelligence | `tblyvuLaeqSomo6YH` | Competitive intelligence |
| Projects | `tblXamFlvckq4oX5N` | Project tracking |
| Vendors | `tbltId3OQkggNh2rf` | Vendor database |
| Quotes | `tbl2wc0qX0VHsDv8O` | Vendor quotes |
| Communications | `tbl4WfY9tEt8DL489` | Communication logs |
| Industry Days | `tbl32MPLr99Sv98DM` | Industry day events |
| Compliance Items | `tblAEqw6jVPPbkban` | Compliance tracking |
| Bid Documents | `tbl8F7mDSp9AFcivk` | Document management |
| Email Accounts | `tblwHfRUQVq4YQa2z` | Email account config |

**Implementation:** `server/routers/airtable.ts`

---

### 2. **SAM.gov API** (Federal Opportunities)
**Purpose:** Real-time federal bid opportunities  
**Status:** ✅ Active  
**API Key:** `SAM_GOV_API_KEY` (environment variable)  
**Endpoint:** `https://api.sam.gov/opportunities/v2/search`

**Sync Job:** Runs daily at 8 AM UTC  
**Implementation:** `server/jobs/federalApisSync.ts`  
**Features:**
- Real-time opportunity search
- Automatic sync to Airtable
- 2113+ opportunities indexed
- Filter by NAICS, agency, deadline

---

### 3. **Manus LLM Integration** (AI Intelligence)
**Purpose:** Bid analysis, proposal generation, risk assessment  
**Status:** ✅ Active  
**API URL:** `BUILT_IN_FORGE_API_URL` (environment variable)  
**API Key:** `BUILT_IN_FORGE_API_KEY` (server-side)  
**Frontend Key:** `VITE_FRONTEND_FORGE_API_KEY` (client-side)

**Implementation:** `server/_core/llm.ts`  
**Features:**
- Bid intelligence generation
- Proposal draft creation
- Risk scoring
- Competitor analysis
- JSON schema structured responses

---

### 4. **Resend Email API** (Email Notifications)
**Purpose:** Send email notifications for bid status changes  
**Status:** ✅ Active  
**API Key:** `RESEND_API_KEY` (environment variable)  
**Endpoint:** `https://api.resend.com/emails`

**Implementation:** `server/_core/resend.ts`, `server/_core/emailNotifications.ts`  
**Features:**
- HTML email templates
- Status change alerts (Under Review, Awarded, Rejected)
- Batch notifications
- Delivery tracking

---

### 5. **Jira API** (Project Management)
**Purpose:** Bid tracking and project management integration  
**Status:** ✅ Configured  
**API URL:** `JIRA_API_URL` (environment variable)  
**API Email:** `JIRA_API_EMAIL` (environment variable)  
**API Token:** `JIRA_API_TOKEN` (environment variable)

**Features:**
- Create issues for new bids
- Update status on submission
- Link documents and approvals
- Track bid lifecycle

---

### 6. **Manus OAuth** (Authentication)
**Purpose:** User authentication and session management  
**Status:** ✅ Active  
**OAuth Server URL:** `OAUTH_SERVER_URL` (environment variable)  
**App ID:** `VITE_APP_ID` (environment variable)  
**Portal URL:** `VITE_OAUTH_PORTAL_URL` (environment variable)

**Implementation:** `server/_core/oauth.ts`  
**Features:**
- Manus OAuth 2.0 flow
- Session cookie management
- Role-based access control
- Team member authentication

---

### 7. **Manus Notification API** (In-App Alerts)
**Purpose:** Real-time in-app notifications  
**Status:** ✅ Active  
**Implementation:** `server/_core/notification.ts`  
**Features:**
- Owner notifications
- Bid status updates
- Approval requests
- System alerts

---

### 8. **Manus Storage API** (S3 File Storage)
**Purpose:** Store bid documents, proposals, attachments  
**Status:** ✅ Active  
**Implementation:** `server/storage.ts`  
**Features:**
- Upload documents to S3
- Generate presigned URLs
- Metadata tracking in database
- Public CDN access

---

### 9. **Manus Data API** (External Data)
**Purpose:** Access external datasets and APIs  
**Status:** ✅ Configured  
**Implementation:** `server/_core/dataApi.ts`  
**Features:**
- Company research
- Market data
- Competitor intelligence
- Industry reports

---

### 10. **Manus Voice Transcription** (Audio Processing)
**Purpose:** Convert audio recordings to text  
**Status:** ✅ Configured  
**Implementation:** `server/_core/voiceTranscription.ts`  
**Features:**
- Whisper API integration
- Meeting transcription
- Audio file support (mp3, wav, webm, m4a)
- Language detection

---

### 11. **Manus Image Generation** (AI Images)
**Purpose:** Generate images for proposals and documents  
**Status:** ✅ Configured  
**Implementation:** `server/_core/imageGeneration.ts`  
**Features:**
- Text-to-image generation
- Image editing
- Proposal illustrations
- Document graphics

---

### 12. **Manus Maps Integration** (Google Maps Proxy)
**Purpose:** Location-based bid analysis  
**Status:** ✅ Active  
**Implementation:** `server/_core/map.ts`, `client/src/components/Map.tsx`  
**Features:**
- Geocoding
- Distance calculations
- Directions
- Place search
- No API key required (proxy authenticated)

---

## Environment Variables Configuration

### Required Variables
```bash
# Airtable
AIRTABLE_API_TOKEN=pat_xxxxx

# SAM.gov
SAM_GOV_API_KEY=xxxxx

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=xxxxx
VITE_FRONTEND_FORGE_API_KEY=xxxxx

# Email
RESEND_API_KEY=re_xxxxx

# Jira
JIRA_API_URL=https://your-domain.atlassian.net
JIRA_API_EMAIL=your-email@example.com
JIRA_API_TOKEN=xxxxx

# OAuth
VITE_APP_ID=xxxxx
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/login

# Database
DATABASE_URL=mysql://user:password@host/database

# Session
JWT_SECRET=your-secret-key

# Site Access
SITE_PASSWORD=xxxxx
SITE_PASSWORD_LORNA=xxxxx
SITE_PASSWORD_ALEXANDER=xxxxx
SITE_PASSWORD_CHRIS=xxxxx
SITE_PASSWORD_NXAI=xxxxx

# Owner Info
OWNER_OPEN_ID=xxxxx
OWNER_NAME=Your Name

# Analytics
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=xxxxx
```

---

## Data Flow Architecture

```
External APIs (SAM.gov, Grants.gov, etc.)
        ↓
Airtable (Central Hub)
        ↓
Dashboard Database (MySQL/TiDB)
        ↓
tRPC Routers (API Layer)
        ↓
React UI (Client)
```

**Key Principle:** Airtable is the single source of truth for all variable data. Dashboard DB stores workflow state and processing results.

---

## API Health Checks

### Current Status (April 1, 2026)
- ✅ Airtable: 24 tables, 2113+ opportunities indexed
- ✅ SAM.gov: 2113 opportunities synced
- ✅ Manus LLM: 3 AI agents active, 13 bids analyzed
- ✅ Resend Email: Email notification system ready
- ✅ Jira: Project management integration configured
- ✅ OAuth: 21 team members authenticated
- ✅ Maps: Location-based analysis active
- ✅ Storage: S3 file uploads working
- ✅ Notifications: In-app alerts active

---

## Sync Jobs

### Daily Syncs (8 AM UTC)
- **Airtable Sync:** Pulls bids from Airtable to Dashboard DB
- **SAM.gov Sync:** Fetches new federal opportunities
- **Grants.gov Sync:** Pulls grant opportunities
- **Market Intelligence:** Updates competitive data

### Implementation
- `server/jobs/airtableSyncScheduler.ts`
- `server/jobs/federalApisSync.ts`

---

## Error Handling & Fallbacks

All API integrations include:
- Automatic retry logic (3 attempts)
- Fallback to cached data
- Error logging to console and Airtable
- Graceful degradation (UI works even if API fails)
- Rate limit handling

---

## Testing & Verification

### Test Files
- `server/airtable.test.ts` — Airtable CRUD operations
- `server/federalApisSync.test.ts` — Federal API sync jobs
- `server/emailNotifications.test.ts` — Email notification system
- `server/auth.logout.test.ts` — OAuth authentication

### Run Tests
```bash
pnpm test
```

---

## Deployment Checklist

- [ ] All environment variables set in production
- [ ] Airtable base ID and token verified
- [ ] SAM.gov API key active
- [ ] Resend email API key configured
- [ ] Jira credentials verified
- [ ] OAuth app registered
- [ ] Database connection tested
- [ ] S3 bucket configured
- [ ] SSL certificates valid
- [ ] DNS records updated
- [ ] Backup strategy in place

---

## Support & Troubleshooting

### Common Issues

**Airtable Connection Failed**
- Verify `AIRTABLE_API_TOKEN` is set
- Check base ID matches `appx1M2PPpD3l531M`
- Ensure token has read/write permissions

**SAM.gov Sync Not Running**
- Check `SAM_GOV_API_KEY` is valid
- Verify cron job is running: `pnpm run dev`
- Check server logs for sync errors

**Email Not Sending**
- Verify `RESEND_API_KEY` is set
- Check email addresses are valid
- Review Resend dashboard for delivery status

**OAuth Login Failing**
- Verify `VITE_APP_ID` matches registered app
- Check `OAUTH_SERVER_URL` is correct
- Clear browser cookies and try again

---

## Next Steps

1. **Real-time Notifications** — Add Slack/email alerts for bid awards
2. **Approval Workflow** — Implement human-in-the-loop approvals
3. **Advanced Analytics** — Add bid win probability predictions
4. **Vendor Integration** — Auto-source vendors via API
5. **Document Automation** — Generate proposals via Manus LLM

---

**Document Version:** 1.0  
**Last Verified:** April 1, 2026  
**Maintained By:** NeutronX AI Development Team
