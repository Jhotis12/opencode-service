import { createHmac, timingSafeEqual } from "node:crypto";

interface SessionPayload {
  sub: string;
  iat: number;
  iatMs?: number;
  exp: number;
}

export class SessionCodec {
  private readonly revokedTokens = new Map<string, number>();
  private readonly revokedBeforeMs = new Map<string, number>();

  constructor(
    private readonly secret: string,
    private readonly ttlSeconds = 7 * 24 * 60 * 60,
  ) {}

  sign(userId: string, now = Date.now()): string {
    const payload: SessionPayload = {
      sub: userId,
      iat: Math.floor(now / 1000),
      iatMs: now,
      exp: Math.floor(now / 1000) + this.ttlSeconds,
    };
    const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const signature = this.signature(body);
    return `${body}.${signature}`;
  }

  verify(token: string | undefined, now = Date.now()): { userId: string } | undefined {
    if (!token) return undefined;
    const revokedUntil = this.revokedTokens.get(token);
    if (revokedUntil !== undefined) {
      if (revokedUntil > now) return undefined;
      this.revokedTokens.delete(token);
    }
    const [body, signature] = token.split(".");
    if (!body || !signature) return undefined;
    const expected = this.signature(body);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return undefined;
    try {
      const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
      if (!payload.sub || payload.exp * 1000 <= now) return undefined;
      const issuedAtMs = payload.iatMs ?? payload.iat * 1000;
      const revokedBefore = this.revokedBeforeMs.get(payload.sub);
      if (revokedBefore !== undefined && issuedAtMs < revokedBefore) return undefined;
      return { userId: payload.sub };
    } catch {
      return undefined;
    }
  }

  /** Revokes a single session token (logout). */
  revoke(token: string | undefined, now = Date.now()): void {
    if (!token) return;
    const payload = this.readPayload(token);
    if (!payload || payload.exp * 1000 <= now) return;
    if (!this.verify(token, now)) return;
    for (const [candidate, expiresAt] of this.revokedTokens) {
      if (expiresAt <= now) this.revokedTokens.delete(candidate);
    }
    this.revokedTokens.set(token, payload.exp * 1000);
  }

  /** Revokes every session token issued before now for a user (password rotation). */
  revokeAllForUser(userId: string, now = Date.now()): void {
    this.revokedBeforeMs.set(userId, Math.max(this.revokedBeforeMs.get(userId) ?? 0, now));
  }

  private readPayload(token: string): SessionPayload | undefined {
    const [body] = token.split(".");
    if (!body) return undefined;
    try {
      return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    } catch {
      return undefined;
    }
  }

  private signature(body: string): string {
    return createHmac("sha256", this.secret).update(body).digest("base64url");
  }
}
