# NeutronX AI - Deployment Guide

## AWS Deployment Architecture

### Infrastructure Stack
- **Frontend**: CloudFront + S3 (static assets)
- **Backend**: ECS Fargate (containerized Node.js)
- **Database**: RDS MySQL (managed)
- **Storage**: S3 (file uploads, documents)
- **CDN**: CloudFront (asset delivery)
- **Monitoring**: CloudWatch + X-Ray

### Deployment Steps

#### 1. Build Docker Image
```bash
docker build -t neutronx-ai:latest .
docker tag neutronx-ai:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/neutronx-ai:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/neutronx-ai:latest
```

#### 2. Deploy to ECS
```bash
aws ecs update-service \
  --cluster neutronx-prod \
  --service neutronx-api \
  --force-new-deployment
```

#### 3. Update CloudFront Distribution
```bash
aws cloudfront create-invalidation \
  --distribution-id E123456 \
  --paths "/*"
```

#### 4. Database Migrations
```bash
pnpm db:push
```

### Environment Variables
All secrets are managed via AWS Secrets Manager:
- `DATABASE_URL` - RDS connection string
- `JWT_SECRET` - Session signing key
- `AIRTABLE_API_TOKEN` - Airtable API key
- `SAM_GOV_API_KEY` - SAM.gov API key
- `BUILT_IN_FORGE_API_KEY` - Manus API key

### Monitoring & Alerts
- CloudWatch Logs: `/aws/ecs/neutronx-api`
- X-Ray Tracing: Enabled for request tracing
- Alarms: High error rate, database connection issues

### Rollback Procedure
```bash
# Revert to previous ECS task definition
aws ecs update-service \
  --cluster neutronx-prod \
  --service neutronx-api \
  --task-definition neutronx-api:PREVIOUS_REVISION
```

### Performance Optimization
- CloudFront caching: 1 hour for static assets, 5 minutes for API
- Database read replicas for analytics queries
- Redis cache layer for session management
- Lambda@Edge for request filtering

### Security Checklist
- [ ] SSL/TLS certificates valid
- [ ] WAF rules enabled
- [ ] VPC security groups configured
- [ ] Database encryption at rest
- [ ] Secrets Manager access restricted
- [ ] CloudTrail logging enabled
- [ ] S3 bucket policies reviewed
