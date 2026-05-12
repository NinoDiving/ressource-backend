import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request, Patch } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MODERATOR, Role.ADMIN, Role.SUPER_ADMIN)
  findAll() {
    return this.commentsService.findAll();
  }

  @Get('resource/:resourceId')
  findByResource(@Param('resourceId') resourceId: string) {
    return this.commentsService.getCommentsByResource(+resourceId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MODERATOR, Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id/state')
  updateState(@Param('id') id: string, @Body('isSuspended') isSuspended: boolean) {
    return this.commentsService.updateState(+id, isSuspended);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Request() req: any, @Body() data: any) {
    return this.commentsService.create(req.user.id, data);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.commentsService.delete(+id);
  }
}
