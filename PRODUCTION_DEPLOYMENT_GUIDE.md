# Production Deployment Guide — Phase 6

**Document Version:** 1.0  
**Last Updated:** April 1, 2026  
**Status:** READY FOR DEPLOYMENT  
**Platform:** NeutronX AI (BP V2.4)

---

## Overview

This guide covers the complete production deployment of the procurement bid deployment system, including all API integrations, database setup, environment configuration, and verification procedures.

---

## 1. Environment Configuration

### Required Environment Variables

```bash
# Government APIs
SAM_GOV_API_KEY=<your-sam-gov-api-key>
GRANTS_GOV_API_KEY=<your-grants-gov-api-key>
DOD_DIBBS_API_KEY=<your-dod-dibbs-api-key>
FEDCONNECT_API_KEY=<your-fedconnect-api-key>

# Email Configuration
RESEND_API_KEY=<your-resend-api-key>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<your-email@neutronx.bid>
SMTP_PASSWORD=<your-app-password>

# S3 Storage
AWS_ACCESS_KEY_ID=<your-aws-access-key>
AWS_SECRET_ACCESS_KEY=<your-aws-secret-key>
AWS_REGION=us-east-1
AWS_S3_BUCKET=neutronx-rfps

# Database
DATABASE_URL=mysql://user:password@host:3306/neutronx_ai

# Manus LLM Integration
BUILT_IN_FORGE_API_KEY=<your-manus-api-key>
BUILT_IN_FORGE_API_URL=https://api.manus.im

# OAuth
OAUTH_SERVER_URL=<your-oauth-server-url>
VITE_OAUTH_PORTAL_URL=<your-oauth-portal-url>

# Jira Integration (Optional)
JIRA_API_URL=https://your-jira-instance.atlassian.net
JIRA_API_EMAIL=<your-jira-email>
JIRA_API_TOKEN=<your-jira-token>
```

### Set Environment Variables

```bash
# Create .env.production file
cat > /home/ubuntu/neutron-x-ai/.env.production << 'EOF'
# Copy all environment variables from above
EOF

# Load environment variables
source /home/ubuntu/neutron-x-ai/.env.production
```

---

## 2. Database Setup

### Create Database Schema

```bash
# Run migrations
cd /home/ubuntu/neutron-x-ai
pnpm db:push

# Verify tables created
mysql -h $DB_HOST -u $DB_USER -p $DB_PASSWORD $DB_NAME -e "SHOW TABLES LIKE 'rfp_%';"
```

### Verify Tables

```sql
-- Check procurement tables
SHOW TABLES WHERE Tables_in_neutronx_ai LIKE '%rfp%' OR Tables_in_neutronx_ai LIKE '%proposal%' OR Tables_in_neutronx_ai LIKE '%submission%';

-- Expected tables:
-- - rfp_records
-- - rfp_documents
-- - proposals
-- - approval_requests
-- - submissions
-- - bid_follow_ups
-- - vendor_quotes
-- - rfq_workflows
```

---

## 3. API Integration Setup

### SAM.gov Integration

```bash
# Test SAM.gov API connection
curl -X GET "https://api.sam.gov/opportunities/v2/search" \
  -H "api_key: $SAM_GOV_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "filters": [
      {"match": {"status": "active"}},
      {"range": {"postedDate": {"gte": "2025-01-01"}}}
    ],
    "pageSize": 10
  }'

# Expected response: List of active opportunities
```

### Grants.gov Integration

```bash
# Test Grants.gov API connection
curl -X GET "https://grants.gov/api/opportunities" \
  -H "Authorization: Bearer $GRANTS_GOV_API_KEY" \
  -H "Content-Type: application/json"

# Expected response: List of grant opportunities
```

### DoD DIBBS Integration

```bash
# Test DoD DIBBS API connection
curl -X GET "https://dibbs.dod.mil/api/opportunities" \
  -H "Authorization: Bearer $DOD_DIBBS_API_KEY" \
  -H "Content-Type: application/json"

# Expected response: List of DoD opportunities
```

---

## 4. S3 Storage Setup

### Create S3 Bucket

```bash
# Create bucket
aws s3api create-bucket \
  --bucket neutronx-rfps \
  --region us-east-1 \
  --create-bucket-configuration LocationConstraint=us-east-1

# Enable versioning
aws s3api put-bucket-versioning \
  --bucket neutronx-rfps \
  --versioning-configuration Status=Enabled

# Set bucket policy for public read access
aws s3api put-bucket-policy \
  --bucket neutronx-rfps \
  --policy '{
    "Version": "2012-10-17",
    "Statement": [
      {
        "Effect": "Allow",
        "Principal": "*",
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::neutronx-rfps/*"
      }
    ]
  }'
```

### Test S3 Upload

```bash
# Create test file
echo "Test RFP document" > test-rfp.pdf

# Upload to S3
aws s3 cp test-rfp.pdf s3://neutronx-rfps/test/test-rfp.pdf

# Verify upload
aws s3 ls s3://neutronx-rfps/test/
```

---

## 5. Email Configuration

### Setup Resend API

```bash
# Test email sending
curl -X POST "https://api.resend.com/emails" \
  -H "Authorization: Bearer $RESEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "noreply@neutronx.bid",
    "to": "test@example.com",
    "subject": "Test Email",
    "html": "<h1>Test Email</h1><p>This is a test email from NeutronX AI.</p>"
  }'
```

### Configure Email Templates

```bash
# Create email templates in Resend
# 1. RFP Analysis Complete
# 2. Approval Request
# 3. Submission Confirmation
# 4. Award Notification
# 5. Follow-up Reminder
```

---

## 6. Jira Integration (Optional)

### Setup Jira OAuth

```bash
# Create Jira API token
# 1. Go to https://id.atlassian.com/manage/api-tokens
# 2. Create new API token
# 3. Copy token to JIRA_API_TOKEN environment variable

# Test Jira connection
curl -X GET "https://your-jira-instance.atlassian.net/rest/api/3/myself" \
  -H "Authorization: Basic $(echo -n $JIRA_API_EMAIL:$JIRA_API_TOKEN | base64)" \
  -H "Content-Type: application/json"
```

### Create Jira Custom Fields

```bash
# Create custom fields for bid tracking
# 1. Solicitation Number
# 2. Win Probability
# 3. Bid Status
# 4. Submission Date
# 5. Award Value
```

---

## 7. Build and Deploy

### Build Application

```bash
# Install dependencies
cd /home/ubuntu/neutron-x-ai
pnpm install

# Build frontend
pnpm build

# Verify build
ls -la dist/
```

### Deploy to AWS

```bash
# Option 1: Deploy to EC2
# 1. SSH into EC2 instance
# 2. Clone repository
# 3. Install dependencies
# 4. Set environment variables
# 5. Run application

ssh -i your-key.pem ec2-user@your-instance.amazonaws.com

# Clone repository
git clone https://github.com/your-org/neutron-x-ai.git
cd neutron-x-ai

# Install dependencies
pnpm install

# Set environment variables
export DATABASE_URL="mysql://..."
export SAM_GOV_API_KEY="..."
# ... set all environment variables

# Start application
pnpm start

# Option 2: Deploy to Docker
# 1. Build Docker image
# 2. Push to ECR
# 3. Deploy to ECS

docker build -t neutronx-ai:latest .
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin $ECR_REGISTRY
docker tag neutronx-ai:latest $ECR_REGISTRY/neutronx-ai:latest
docker push $ECR_REGISTRY/neutronx-ai:latest
```

---

## 8. Verification Procedures

### Health Checks

```bash
# Check application health
curl -X GET "https://your-app.neutronx.bid/api/health"

# Expected response:
# {
#   "status": "ok",
#   "timestamp": "2025-04-01T13:36:14Z",
#   "uptime": 3600,
#   "database": "connected",
#   "storage": "connected"
# }
```

### API Endpoint Testing

```bash
# Test RFP analysis endpoint
curl -X POST "https://your-app.neutronx.bid/api/trpc/procurement.analyzeRFP" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bidId": 1,
    "rfpText": "Sample RFP...",
    "solicitationNumber": "W912L4-25-R-0001"
  }'

# Test proposal generation endpoint
curl -X POST "https://your-app.neutronx.bid/api/trpc/procurement.generateProposal" \
  -H "Authorization: Bearer $AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bidId": 1,
    "rfpId": 1,
    "companyInfo": {},
    "teamMembers": [],
    "pricing": {}
  }'
```

### Database Verification

```bash
# Verify database connectivity
mysql -h $DB_HOST -u $DB_USER -p $DB_PASSWORD $DB_NAME -e "SELECT COUNT(*) as table_count FROM information_schema.tables WHERE table_schema='neutronx_ai';"

# Verify tables have correct structure
mysql -h $DB_HOST -u $DB_USER -p $DB_PASSWORD $DB_NAME -e "DESCRIBE rfp_records;"
```

### S3 Verification

```bash
# Verify S3 bucket access
aws s3 ls s3://neutronx-rfps/

# Test file upload and download
aws s3 cp test-file.txt s3://neutronx-rfps/test/
aws s3 cp s3://neutronx-rfps/test/test-file.txt test-file-downloaded.txt
```

---

## 9. Monitoring and Logging

### Setup CloudWatch Monitoring

```bash
# Create CloudWatch log group
aws logs create-log-group --log-group-name /neutronx-ai/production

# Create CloudWatch alarms
aws cloudwatch put-metric-alarm \
  --alarm-name neutronx-ai-cpu-high \
  --alarm-description "Alert when CPU is high" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 2
```

### Application Logging

```bash
# Configure application logging
# 1. Set LOG_LEVEL=info
# 2. Configure log rotation
# 3. Send logs to CloudWatch
# 4. Setup log alerts for errors
```

---

## 10. Rollback Procedures

### Rollback Steps

```bash
# If deployment fails:
# 1. Stop current application
sudo systemctl stop neutronx-ai

# 2. Restore previous version
git checkout previous-version
pnpm install
pnpm build

# 3. Start application
sudo systemctl start neutronx-ai

# 4. Verify health
curl https://your-app.neutronx.bid/api/health
```

---

## 11. Post-Deployment Checklist

- [ ] All environment variables set
- [ ] Database migrations completed
- [ ] API connections verified
- [ ] S3 bucket configured
- [ ] Email templates created
- [ ] Health checks passing
- [ ] API endpoints responding
- [ ] Logs being collected
- [ ] Monitoring alerts configured
- [ ] Backup procedures tested
- [ ] Rollback procedures documented
- [ ] Team trained on deployment
- [ ] Documentation updated
- [ ] Performance baseline established

---

## 12. Support and Troubleshooting

### Common Issues

**Issue: Database connection failed**
- Check DATABASE_URL environment variable
- Verify MySQL server is running
- Check firewall rules
- Verify credentials

**Issue: S3 upload failed**
- Check AWS credentials
- Verify bucket exists
- Check bucket permissions
- Verify file size limits

**Issue: API rate limiting**
- Check API rate limits
- Implement exponential backoff
- Use caching where possible
- Contact API provider for higher limits

**Issue: Email delivery failed**
- Check Resend API key
- Verify email addresses
- Check email templates
- Review bounce/spam reports

---

**Document Status:** Ready for production deployment

**Next Review Date:** April 15, 2026

**Owner:** NeutronX AI DevOps Team
