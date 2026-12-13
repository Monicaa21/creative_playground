
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateFavoriteDto } from './dto/create-favorite.dto.js';

@Injectable()
export class FavoritesService {
  constructor(@Inject(DatabaseService) private readonly db: DatabaseService) {}

  async list(userId: string) {
    const { rows } = await this.db.query(
      `SELECT id, template_id AS "templateId", name, colors, created_at AS "createdAt"
       FROM favorites
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId],
    );

    return rows;
  }

  // Mengambil satu desain berdasarkan ID
  async findOne(userId: string, id: string) {
    const { rows } = await this.db.query(
      `SELECT id, template_id AS "templateId", name, colors, created_at AS "createdAt"
       FROM favorites
       WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );

    if (!rows.length) {
      throw new NotFoundException('Favorite tidak ditemukan');
    }

    return rows[0];
  }

  // Membuat favorite baru
  async create(userId: string, dto: CreateFavoriteDto) {
    const { rows } = await this.db.query(
      `INSERT INTO favorites (user_id, template_id, name, colors)
       VALUES ($1, $2, $3, $4)
       RETURNING id, template_id AS "templateId", name, colors, created_at AS "createdAt"`,
      [userId, dto.templateId, dto.name, JSON.stringify(dto.colors)],
    );

    return rows[0];
  }

  // Memperbarui favorite yang sudah ada
  async update(userId: string, id: string, dto: CreateFavoriteDto) {
    const { rows } = await this.db.query(
      `UPDATE favorites
       SET name = $3, colors = $4
       WHERE id = $1 AND user_id = $2
       RETURNING id, template_id AS "templateId", name, colors, created_at AS "createdAt"`,
      [id, userId, dto.name, JSON.stringify(dto.colors)],
    );

    if (!rows.length) {
      throw new NotFoundException('Favorite tidak ditemukan');
    }

    return rows[0];
  }

  // Menghapus favorite
  async remove(userId: string, id: string) {
    const { rowCount } = await this.db.query(
      'DELETE FROM favorites WHERE id = $1 AND user_id = $2',
      [id, userId],
    );

    if (!rowCount) {
      throw new NotFoundException('Favorite tidak ditemukan');
    }

    return { ok: true };
  }
}
