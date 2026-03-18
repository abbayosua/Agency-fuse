# Supabase Credentials

> ⚠️ **Note**: These are development credentials. For production, use environment variables and secure key management.

---

## Project Information

- **Project Reference**: `uxkjbkqpofamhyslupoz`
- **Region**: `ap-northeast-1` (AWS Tokyo)

---

## Database Connection

### Connection String (Prisma/Direct)
```
postgresql://postgres.uxkjbkqpofamhyslupoz:[YOUR-PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres
```

### Connection Pooler (Serverless/Vercel)
```
postgresql://postgres.uxkjbkqpofamhyslupoz:[YOUR-PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

### Direct Connection (Migrations)
```
postgresql://postgres.uxkjbkqpofamhyslupoz:[YOUR-PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres
```

---

## API Keys

### Anon Public Key (Client-side)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4a2pia3Fwb2ZhbWh5c2x1cG96Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4NzI2NjksImV4cCI6MjA4OTQ0ODY2OX0.8gb1OTMXX053rVQtg3BaQbcbqdMq8e17fTlHEiH6pKM
```
- **Safe to use**: In client-side code
- **Use for**: Public read operations, authentication

### Service Role Key (Server-side)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4a2pia3Fwb2ZhbWh5c2x1cG96Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3Mzg3MjY2OSwiZXhwIjoyMDg5NDQ4NjY5fQ.m0nkqFaQnoHXou1asp9NYatECBDbVhaKRZe7nZSF6eg
```
- **⚠️ SECRET**: Never expose in client-side code
- **Use for**: Server-side operations, admin tasks, bypassing RLS

---

## Environment Variables

Add these to your `.env` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://uxkjbkqpofamhyslupoz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4a2pia3Fwb2ZhbWh5c2x1cG96Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4NzI2NjksImV4cCI6MjA4OTQ0ODY2OX0.8gb1OTMXX053rVQtg3BaQbcbqdMq8e17fTlHEiH6pKM
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4a2pia3Fwb2ZhbWh5c2x1cG96Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3Mzg3MjY2OSwiZXhwIjoyMDg5NDQ4NjY5fQ.m0nkqFaQnoHXou1asp9NYatECBDbVhaKRZe7nZSF6eg

# Database (for Prisma)
DATABASE_URL="postgresql://postgres.uxkjbkqpofamhyslupoz:[YOUR-PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.uxkjbkqpofamhyslupoz:[YOUR-PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres"
```

---

## Supabase Dashboard

- **Dashboard URL**: https://supabase.com/dashboard/project/uxkjbkqpofamhyslupoz
