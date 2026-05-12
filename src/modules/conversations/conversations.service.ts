import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ConversationsService {
  constructor(private prisma: PrismaService) {}

  async createConversation(data: { title?: string, participantIds: number[], resourceId?: number, firstMessage?: string, senderId: number }) {
    const conversation = await this.prisma.conversation.create({
      data: {
        title: data.title,
        participants: {
          connect: data.participantIds.map(id => ({ id })),
        },
        resourceConversations: data.resourceId ? {
          create: {
            resourceId: data.resourceId
          }
        } : undefined,
        messages: data.firstMessage ? {
          create: {
            text: data.firstMessage,
            senderId: data.senderId
          }
        } : undefined
      },
      include: {
        participants: true,
        messages: {
          include: {
            sender: true
          }
        }
      }
    });
    return conversation;
  }

  async findByUser(userId: number) {
    return this.prisma.conversation.findMany({
      where: {
        participants: {
          some: {
            id: userId
          }
        }
      },
      include: {
        participants: true,
        messages: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 1,
          include: {
            sender: true
          }
        },
        resourceConversations: {
          include: {
            resource: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  async findOne(id: number) {
    return this.prisma.conversation.findUnique({
      where: { id },
      include: {
        participants: true,
        messages: {
          orderBy: {
            createdAt: 'asc'
          },
          include: {
            sender: true
          }
        }
      }
    });
  }

  async addMessage(conversationId: number, senderId: number, text: string) {
    return this.prisma.message.create({
      data: {
        text,
        senderId,
        conversationId
      },
      include: {
        sender: true
      }
    });
  }
}
