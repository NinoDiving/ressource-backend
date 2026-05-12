import { Controller, Post, Body } from '@nestjs/common';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('send')
  sendMessage(@Body() data: any) {
    return this.messagesService.sendMessage(data);
  }

  @Post()
  writeMessage(@Body() data: any) {
    return this.messagesService.writeMessage(data);
  }
}
