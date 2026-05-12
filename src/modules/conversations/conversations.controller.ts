import { Controller, Get, Post, Body, Param, Request, UseGuards } from '@nestjs/common';
import { ConversationsService } from './conversations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('conversations')
@Controller('conversations')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ConversationsController {
  constructor(private readonly conversationsService: ConversationsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle discussion de groupe' })
  async create(@Request() req: any, @Body() body: { title?: string, participantIds: number[], resourceId?: number, message: string }) {
    // On s'assure que le créateur est inclus dans les participants
    const participantIds = Array.from(new Set([...body.participantIds, req.user.id]));
    return this.conversationsService.createConversation({
      ...body,
      participantIds,
      senderId: req.user.id,
      firstMessage: body.message
    });
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer mes discussions' })
  async findAll(@Request() req: any) {
    return this.conversationsService.findByUser(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une discussion par ID' })
  async findOne(@Param('id') id: string) {
    return this.conversationsService.findOne(+id);
  }

  @Post(':id/messages')
  @ApiOperation({ summary: 'Ajouter un message à une discussion' })
  async addMessage(@Request() req: any, @Param('id') id: string, @Body() body: { text: string }) {
    return this.conversationsService.addMessage(+id, req.user.id, body.text);
  }
}
