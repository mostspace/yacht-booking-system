# Conceptual Questions

## 1. How would you deploy this kind of app?

For a Next.js app like this, I'd probably go with Vercel since it's made for Next.js. You just connect your GitHub repo and it handles the deployment automatically. Every push triggers a new build which is convenient.

If I needed more control or wanted to use another cloud provider, I'd containerize it with Docker and deploy to AWS (EC2 or ECS), Google Cloud Run, or DigitalOcean. Would need to set up nginx as a reverse proxy and configure CI/CD with GitHub Actions.

For the database part - the JSON file is fine for this test but in production I'd switch to PostgreSQL or MySQL. Would probably use Prisma for the ORM since it works well with TypeScript and makes database access type-safe.

## 2. How would you handle caching of frequent API responses?

There are a few approaches depending on the requirements:

On the client side, I'd use React Query or SWR. These libraries handle caching automatically and have options for cache invalidation when you create/update data. They also handle refetching and stale data pretty well.

For server-side caching, Redis would be my go-to. You cache the GET /bookings response and set a TTL based on how often the data changes - maybe 5-10 minutes for booking data. When someone creates a new booking, you invalidate the cache so it fetches fresh data. Standard cache-aside pattern.

Could also add HTTP caching headers (Cache-Control, ETags) to the API responses. And if you're serving static content, using a CDN would help.

Next.js has some built-in caching options too with the revalidate option and ISR (Incremental Static Regeneration) which could work for semi-static data.

## 3. If you had more time, what strategies would you think about when building an API?

Lots of things I'd consider:

**Architecture stuff:**
- Follow REST conventions properly - right HTTP methods, status codes, resource naming
- Add API versioning (like /api/v1/bookings) so you can make changes without breaking existing clients
- For complex apps with lots of relationships, GraphQL might be better than REST
- If the app grows, could split into microservices by domain

**Security:**
- Authentication and authorization - JWT or OAuth2
- Rate limiting to prevent abuse
- Better input validation - Zod or Joi for schema validation
- CORS configuration
- Use parameterized queries to prevent SQL injection
- Force HTTPS

**Performance:**
- Pagination for large datasets (cursor or offset-based)
- Query parameters for filtering and sorting
- Database indexing on frequently queried fields
- Connection pooling
- Make APIs stateless so they're easy to scale horizontally

**Monitoring:**
- Proper logging with a structured logger (Winston or Pino)
- Error tracking with Sentry
- APM tools like New Relic or Datadog
- Health check endpoints (/health, /ready)
- Track metrics like response time, error rate, throughput

**Developer Experience:**
- API documentation with Swagger/OpenAPI
- Generate TypeScript types from the API spec
- Write tests - unit, integration, E2E
- Provide Postman collections with example requests

**Database:**
- Use migrations (Prisma Migrate, Knex, etc.)
- Soft deletes for audit trail
- Transactions for multi-step operations
- Audit logging

**Business Logic:**
- For this booking app specifically - check for overlapping bookings on the same yacht
- Cancellation policies
- Maybe webhooks to notify other systems when bookings are created
- Background jobs for things like sending emails (using Bull or BullMQ)

Those are the main things I'd think about. Obviously you don't implement everything at once, but it's good to have a plan for scaling as the app grows.
