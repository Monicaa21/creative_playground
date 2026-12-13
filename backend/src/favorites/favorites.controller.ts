import { Body, Controller, Delete, Get, Inject, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { FavoritesService } from './favorites.service.js';
import { CreateFavoriteDto } from './dto/create-favorite.dto.js';

// prefix: favorites
@Controller('favorites')
@UseGuards(AuthGuard)
export class FavoritesController {
  constructor(
    @Inject(FavoritesService)
    private readonly service: FavoritesService) {}

  @Get()
  list(@Req() req: any) {
    return this.service.list(req.user.id);
  }

  // Mengambil satu favorite
  @Get(':id')
  findOne(
    @Req() req: any,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.service.findOne(req.user.id, id);
  }

  // Make new favorite
  @Post()
  create(@Req() req: any, @Body() dto: CreateFavoriteDto) {
    return this.service.create(req.user.id, dto);
  }

  // Memperbarui favorite
  @Patch(':id')
  update(
    @Req() req: any,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateFavoriteDto,
  ) {
    return this.service.update(req.user.id, id, dto);
  }

  // Delete favorite
  @Delete(':id')
  remove(
    @Req() req: any,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.service.remove(req.user.id, id);
  }
}
