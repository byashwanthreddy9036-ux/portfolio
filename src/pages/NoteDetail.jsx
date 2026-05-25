import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { notes } from '../data/notes'
import { staggerContainer, staggerItem } from '../animations/variants'

// ── Inline note content ────────────────────────────────────
const noteContent = {
  'jwt-architecture': {
    body: `
## The Problem with Session-Based Auth in Microservices

When you have a single monolithic backend, session management is straightforward —
store sessions in memory or a shared database, and every request hits the same process.

In a microservice architecture, this breaks down immediately.
Service A doesn't have access to Service B's session store.
You need a stateless authentication mechanism. That's JWT.

## How JWT Works

A JSON Web Token is a signed payload consisting of three parts:

\`\`\`
header.payload.signature
\`\`\`

- **Header**: Algorithm and token type
- **Payload**: Claims — user ID, roles, expiry
- **Signature**: HMAC or RSA signature verifiable without a database call

The critical property: any service that has the public key can verify the token
without calling a central auth service on every request.

## The Refresh Token Pattern

JWTs should have short expiry times (15 minutes is a common choice).
Long-lived JWTs are security liabilities — if compromised, they're valid until expiry.

To avoid forcing users to re-authenticate every 15 minutes, use refresh tokens:

1. Access token: short-lived, stateless, stored in memory
2. Refresh token: long-lived, opaque, stored in HttpOnly cookie
3. On access token expiry, the client silently exchanges the refresh token for a new pair

**Refresh token rotation** is critical: each refresh token is single-use.
If a refresh token is reused, it indicates theft — invalidate the entire token family.

## Service-Level Validation

At Codit, I built a FastAPI API gateway that centralized JWT validation:

\`\`\`python
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer
import jwt

security = HTTPBearer()

def validate_token(token: str = Depends(security)):
    try:
        payload = jwt.decode(token.credentials, SECRET_KEY, algorithms=["HS256"])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
\`\`\`

Services behind the gateway receive pre-validated user context as a request header.
They don't touch JWT at all — the gateway handles it.

## What to Watch For

- Never store JWTs in localStorage (XSS risk)
- Always validate the \`alg\` header — the "alg: none" attack is real
- Use asymmetric keys (RS256) in multi-tenant systems where external services need to verify tokens
- Build a revocation list for high-security scenarios (admin revocations, suspicious activity)
    `,
  },
  'docker-production': {
    body: `
## Why Most Docker Setups Fail in Production

Development Docker configs are not production configs.
The common mistake: treating \`docker run myapp\` as deployment.

Production Docker needs:

- Multi-stage builds (minimize attack surface, reduce image size)
- Health checks (orchestrators need to know service state)
- Proper signal handling (graceful shutdown on SIGTERM)
- Non-root users (security baseline)
- Resource limits (prevent a single container from taking down the host)

## Multi-Stage Builds

\`\`\`dockerfile
# Stage 1: Build
FROM python:3.11-slim as builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Stage 2: Runtime
FROM python:3.11-slim
WORKDIR /app
COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY . .

# Non-root user
RUN adduser --disabled-password --gecos '' appuser
USER appuser

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \\
  CMD curl -f http://localhost:8000/health || exit 1

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
\`\`\`

## Nginx as Reverse Proxy

At Codit, we ran FastAPI behind Nginx for SSL termination,
rate limiting, and static file serving:

\`\`\`nginx
upstream api {
    server api:8000;
}

server {
    listen 443 ssl;
    server_name api.example.com;

    location / {
        proxy_pass http://api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
\`\`\`

## CI/CD Integration

The pipeline that worked at Sparklex:

1. Lint + test on every push
2. Build Docker image, tag with git SHA
3. Push to registry
4. Deploy to staging, run smoke tests
5. Deploy to production on merge to main

Simple. Auditable. Reproducible.
    `,
  },
  'fastapi-gateway': {
    body: `
## What an API Gateway Does

An API gateway is a single entry point for all client requests to a microservice mesh.
Its responsibilities:

- Authentication and authorization
- Rate limiting
- Request validation
- Routing to upstream services
- Logging and tracing
- Response caching

FastAPI is excellent for this because its middleware system is composable and performant.

## Rate Limiting with a Token Bucket

\`\`\`python
from fastapi import Request, HTTPException
from collections import defaultdict
import time

class RateLimiter:
    def __init__(self, rate: int, window: int):
        self.rate = rate
        self.window = window
        self.requests = defaultdict(list)

    def is_allowed(self, client_id: str) -> bool:
        now = time.time()
        window_start = now - self.window
        self.requests[client_id] = [
            t for t in self.requests[client_id] if t > window_start
        ]
        if len(self.requests[client_id]) < self.rate:
            self.requests[client_id].append(now)
            return True
        return False

limiter = RateLimiter(rate=100, window=60)

@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    client_ip = request.client.host
    if not limiter.is_allowed(client_ip):
        raise HTTPException(status_code=429, detail="Rate limit exceeded")
    return await call_next(request)
\`\`\`

## Structured Logging

Every request should produce a structured log entry:

\`\`\`python
import structlog
import time

logger = structlog.get_logger()

@app.middleware("http")
async def logging_middleware(request: Request, call_next):
    start = time.time()
    response = await call_next(request)
    duration = time.time() - start

    logger.info(
        "request",
        method=request.method,
        path=request.url.path,
        status=response.status_code,
        duration_ms=round(duration * 1000, 2),
        client=request.client.host,
    )
    return response
\`\`\`

This is what we built at Codit. Every request is observable.
Debugging becomes reading logs, not guessing.
    `,
  },
}

export default function NoteDetail() {
  const { slug } = useParams()
  const note = notes.find((n) => n.slug === slug)

  if (!note) return <Navigate to="/engineering-notes" replace />
  if (note.status !== 'published') return <Navigate to="/engineering-notes" replace />

  const content = noteContent[slug]

  // Render markdown-like content as simple formatted sections
  const renderContent = (text) => {
    if (!text) return null
    return text.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return (
        <h2 key={i} className="text-xl font-semibold text-text-primary mt-10 mb-4" style={{ letterSpacing: '-0.02em' }}>
          {line.slice(3)}
        </h2>
      )
      if (line.startsWith('# '))  return (
        <h1 key={i} className="text-2xl font-bold text-text-primary mt-12 mb-6" style={{ letterSpacing: '-0.025em' }}>
          {line.slice(2)}
        </h1>
      )
      if (line.startsWith('```')) return null
      if (line.startsWith('- '))  return (
        <li key={i} className="flex items-start gap-3 text-text-secondary text-sm">
          <span className="text-accent/60 mt-0.5 shrink-0">—</span>
          <span>{line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')}</span>
        </li>
      )
      if (line.trim() === '')     return <div key={i} className="h-3" />
      return (
        <p key={i} className="text-text-secondary text-sm leading-relaxed">
          {line.replace(/\*\*(.*?)\*\*/g, '$1')}
        </p>
      )
    })
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">

      {/* Back */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-10"
      >
        <Link to="/engineering-notes">
          <Button variant="ghost" leftIcon={<ArrowLeft className="w-4 h-4" />} size="sm">
            Engineering Notes
          </Button>
        </Link>
      </motion.div>

      {/* Article */}
      <motion.article
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={staggerItem} className="mb-10">
          <SectionLabel className="mb-4">Engineering Notes</SectionLabel>
          <h1 className="text-headline text-text-primary mb-5">{note.title}</h1>
          <p className="text-text-secondary text-base leading-relaxed mb-6">{note.description}</p>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-text-muted" />
              <span className="font-mono text-xs text-text-muted">{note.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-text-muted" />
              <span className="font-mono text-xs text-text-muted">{note.readingTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] text-accent/70 bg-accent/5 border border-accent/10 px-2 py-0.5 rounded-full"
              >
                # {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={staggerItem}
          className="bg-surface-2 border border-border rounded-2xl p-8 shadow-card prose-engineering"
        >
          {content ? (
            <div className="space-y-3">
              {renderContent(content.body)}
            </div>
          ) : (
            <p className="text-text-muted text-sm">Content coming soon.</p>
          )}
        </motion.div>
      </motion.article>
    </div>
  )
}
