import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(data: any) {
    return this.prisma.message.create({
      data,
    });
  }

  async writeMessage(data: any) {
    // Cette méthode dans le diagramme semble liée à la création d'un message dans une conversation
    return this.prisma.message.create({
      data,
    });
  }
}
