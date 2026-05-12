import { Controller, Post, Body, Get, Param, Patch, Query, Delete, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  findAll() {
    return this.usersService.findAll();
  }

  @Get('favorites/me')
  @UseGuards(JwtAuthGuard)
  findMyFavorites(@Request() req: any) {
    return this.usersService.findFavorites(req.user.id);
  }

  @Get('search')
  @UseGuards(JwtAuthGuard)
  search(@Query('q') query: string) {
    return this.usersService.searchUsers(query);
  }

  @Patch(':id/role')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  updateRole(@Param('id') id: string, @Body('role') role: string) {
    return this.usersService.updateRole(+id, role);
  }

  @Patch(':id/state')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  changeUserAccountState(@Param('id') id: string, @Body('isActive') isActive: boolean) {
    return this.usersService.changeUserAccountState(+id, isActive);
  }

  @Get('stats')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  getUsersStats(@Query() filterParams: any) {
    return this.usersService.getUsersStats(filterParams);
  }

  @Get('stats/export')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  exportStat() {
    return this.usersService.exportStat();
  }

  @Post(':id/favorites/:resourceId')
  addToFavorite(@Param('id') id: string, @Param('resourceId') resourceId: string) {
    return this.usersService.addToFavorite(+id, +resourceId);
  }

  @Delete(':id/favorites/:resourceId')
  removeFromFavorite(@Param('id') id: string, @Param('resourceId') resourceId: string) {
    return this.usersService.removeFromFavorite(+id, +resourceId);
  }

  @Post('admin')
  @Roles(Role.SUPER_ADMIN)
  createAdminAccount(@Body() data: any) {
    return this.usersService.createAdminAccount(data);
  }

  @Post('modo')
  @Roles(Role.SUPER_ADMIN)
  createModoAccount(@Body() data: any) {
    return this.usersService.createModoAccount(data);
  }
}
