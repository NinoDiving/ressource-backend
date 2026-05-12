import { Controller, Post, Body, Get, Param, Patch, Delete, Query, UseGuards, Request } from '@nestjs/common';
import { ResourcesService } from './resources.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';

@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  createResource(@Request() req: any, @Body() data: any) {
    return this.resourcesService.createResource(req.user.id, data);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  findMyResources(@Request() req: any) {
    return this.resourcesService.findMyResources(req.user.id);
  }

  @Patch(':id')
  editOwnContent(@Param('id') id: string, @Body() data: any) {
    return this.resourcesService.editOwnContent(+id, data);
  }

  @Patch(':id/suspend-own')
  suspendOwnContent(@Param('id') id: string) {
    return this.resourcesService.suspendOwnContent(+id);
  }

  @Delete(':id/own')
  deleteOwnContent(@Param('id') id: string) {
    return this.resourcesService.deleteOwnContent(+id);
  }

  @Patch(':id/validate-request')
  sendToValidation(@Param('id') id: string) {
    return this.resourcesService.sendToValidation(+id);
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MODERATOR, Role.ADMIN, Role.SUPER_ADMIN)
  findPendingResources() {
    return this.resourcesService.findPendingResources();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const resource = await this.resourcesService.findOne(+id);
    if (!resource) throw new (await import('@nestjs/common')).NotFoundException(`Ressource ${id} non trouvée`);
    return resource;
  }

  @Patch(':id/validate')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MODERATOR, Role.ADMIN, Role.SUPER_ADMIN)
  validatePublication(@Param('id') id: string) {
    return this.resourcesService.validatePublication(+id);
  }

  @Get()
  listResources(@Query() filterParams: any) {
    return this.resourcesService.listResources(filterParams);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  getResourcesStats(@Query() filterParams: any) {
    return this.resourcesService.getResourcesStats(filterParams);
  }

  @Patch(':id/suspend')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  suspendResource(@Param('id') id: string) {
    return this.resourcesService.suspendResource(+id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  deleteResource(@Param('id') id: string) {
    return this.resourcesService.deleteResource(+id);
  }

  @Patch(':id/state')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.MODERATOR, Role.ADMIN, Role.SUPER_ADMIN)
  changeState(@Param('id') id: string, @Body('state') state: string) {
    return this.resourcesService.changeState(+id, state);
  }
}
