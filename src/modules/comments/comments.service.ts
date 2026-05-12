import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async getCommentsByResource(resourceId: number) {
    return this.prisma.comment.findMany({
      where: { 
        resourceId: Number(resourceId),
        parentId: null,
        isSuspended: false // On ne montre que les non-suspendus en public
      },
      include: {
        user: { select: { id: true, name: true } },
        replies: {
          where: { isSuspended: false },
          include: {
            user: { select: { id: true, name: true } }
          },
          orderBy: { insertionTime: 'asc' }
        }
      },
      orderBy: { insertionTime: 'desc' },
    });
  }

  async findAll() {
    return this.prisma.comment.findMany({
      include: {
        user: { select: { id: true, name: true, mail: true, isActive: true } },
        resource: { select: { id: true, title: true } }
      },
      orderBy: { insertionTime: 'desc' }
    });
  }

  async updateState(id: number, isSuspended: boolean) {
    return this.prisma.comment.update({
      where: { id },
      data: { isSuspended }
    });
  }

  async create(userId: number, data: any) {
    try {
      return await this.prisma.comment.create({
        data: {
          content: data.content,
          user: { connect: { id: Number(userId) } },
          resource: { connect: { id: Number(data.resourceId) } },
          ...(data.parentId ? { parent: { connect: { id: Number(data.parentId) } } } : {}),
        },
        include: {
          user: { select: { id: true, name: true } }
        }
      });
    } catch (error) {
      console.error('[ERROR] Prisma Create Comment failed:', error);
      throw error;
    }
  }

  async delete(id: number) {
    return this.prisma.comment.delete({
      where: { id },
    });
  }
}
