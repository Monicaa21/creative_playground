import { ConflictException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'node:crypto';
import { DatabaseService } from '../database/database.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

export type PublicUser = { id: string; email: string; username: string };

const DAY = 24 * 60 * 60 * 1000;
export const SESSION_SHORT = 1 * DAY; // tanpa "remember me"
export const SESSION_LONG = 30 * DAY; // dengan "remember me"

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

@Injectable()
export class AuthService {
  constructor(@Inject(DatabaseService) private readonly db: DatabaseService) {}

  async register(dto: RegisterDto): Promise<PublicUser> {
    const passwordHash = await bcrypt.hash(dto.password, 12);
    try {
      const { rows } = await this.db.query<PublicUser>(
        `INSERT INTO users (email, username, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, email, username`,
        [dto.email, dto.username, passwordHash],
      );
      return rows[0];
    } catch (err: any) {
      if (err?.code === '23505') throw new ConflictException('Email sudah terdaftar');
      throw err;
    }
  }

  async validateUser(dto: LoginDto): Promise<PublicUser> {
    const { rows } = await this.db.query(
      'SELECT id, email, username, password_hash FROM users WHERE email = $1',
      [dto.email],
    );
    const user = rows[0];
    const ok = user && (await bcrypt.compare(dto.password, user.password_hash));
    if (!ok) throw new UnauthorizedException('Email atau password salah');
    return { id: user.id, email: user.email, username: user.username };
  }

  async createSession(userId: string, remember: boolean) {
    const token = randomBytes(32).toString('hex');
    const maxAge = remember ? SESSION_LONG : SESSION_SHORT;
    await this.db.query(
      `INSERT INTO sessions (user_id, token_hash, expires_at)
       VALUES ($1, $2, now() + ($3 || ' milliseconds')::interval)`,
      [userId, hashToken(token), String(maxAge)],
    );
    return { token, maxAge };
  }

  async getUserBySession(token: string): Promise<PublicUser | null> {
    const { rows } = await this.db.query<PublicUser>(
      `SELECT u.id, u.email, u.username
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > now()`,
      [hashToken(token)],
    );
    return rows[0] ?? null;
  }

  async destroySession(token: string) {
    await this.db.query('DELETE FROM sessions WHERE token_hash = $1', [hashToken(token)]);
  }
}
