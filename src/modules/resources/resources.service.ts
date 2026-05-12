import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ResourcesService {
  constructor(private prisma: PrismaService) {}

  // --- Resource methods ---
  async createResource(userId: number, data: any) {
    return this.prisma.resource.create({
      data: {
        title: data.title,
        description: data.description,
        content: data.content,
        categoryId: parseInt(data.categoryId),
        typeId: parseInt(data.typeId),
        imageUrl: data.imageUrl,
        userId: userId,
        isDrafted: data.isDrafted ?? true,
        isSuspended: true,
      },
    });
  }

  async editOwnContent(id: number, data: any) {
    return this.prisma.resource.update({
      where: { id },
      data,
    });
  }

  async suspendOwnContent(id: number) {
    return this.prisma.resource.update({
      where: { id },
      data: { isSuspended: true },
    });
  }

  async deleteOwnContent(id: number) {
    return this.prisma.resource.delete({
      where: { id },
    });
  }

  async sendToValidation(id: number) {
    // Dans votre diagramme, cela correspond à passer à l'état "Pending"
    return this.prisma.resource.update({
      where: { id },
      data: { isDrafted: false }, 
    });
  }

  // --- privileged_modo methods ---
  async validatePublication(id: number) {
    return this.prisma.resource.update({
      where: { id },
      data: { isDrafted: false, isSuspended: false, isValidated: true }, // Marquer comme validée définitivement
    });
  }

  // --- privileged_admin methods ---
  async listResources(filterParams: any) {
    const skipValue = parseInt(filterParams.skip) || 0;
    const takeValue = parseInt(filterParams.take) || 10;
    
    // On construit un objet WHERE propre
    const queryWhere: any = {
      isDrafted: false,
      isSuspended: false,
    };

    if (filterParams.categoryId && filterParams.categoryId !== '') {
      queryWhere.categoryId = parseInt(filterParams.categoryId);
    }
    if (filterParams.typeId && filterParams.typeId !== '') {
      queryWhere.typeId = parseInt(filterParams.typeId);
    }
    if (filterParams.searchTerm && filterParams.searchTerm !== '') {
      queryWhere.OR = [
        { title: { contains: filterParams.searchTerm, mode: 'insensitive' } },
        { description: { contains: filterParams.searchTerm, mode: 'insensitive' } },
      ];
    }
    const [resources, total] = await Promise.all([
      this.prisma.resource.findMany({
        where: queryWhere,
        skip: skipValue,
        take: takeValue,
        include: { user: true, type: true, category: true },
        orderBy: { insertionTime: filterParams.sortOrder === 'asc' ? 'asc' : 'desc' },
      }),
      this.prisma.resource.count({ where: queryWhere }),
    ]);

    return { resources, total };
  }

  async findMyResources(userId: number) {
    return this.prisma.resource.findMany({
      where: { userId },
      include: { type: true, category: true },
      orderBy: { insertionTime: 'desc' },
    });
  }

  async findPendingResources() {
    const pending = await this.prisma.resource.findMany({
      where: { 
        isDrafted: false, 
        isSuspended: true 
      },
      include: { user: true, type: true, category: true },
      orderBy: { insertionTime: 'asc' }, // Older first for moderation
    });
    return pending;
  }

  async getResourcesStats(filterParams: any) {
    const total = await this.prisma.resource.count();
    return { total, filterParams };
  }

  async suspendResource(id: number) {
    return this.prisma.resource.update({
      where: { id },
      data: { isSuspended: true },
    });
  }

  async deleteResource(id: number) {
    return this.prisma.resource.delete({
      where: { id },
    });
  }

  async changeState(id: number, state: string) {
    // Logique simplifiée pour changer l'état
    const updateData: any = {};
    if (state === 'Publish') {
      updateData.isDrafted = false;
      updateData.isSuspended = true; // Submit for moderation
    } else if (state === 'Suspend') {
      updateData.isSuspended = true;
    } else if (state === 'Draft') {
      updateData.isDrafted = true;
      updateData.isSuspended = true;
    }
    return this.prisma.resource.update({
      where: { id },
      data: updateData,
    });
  }

  async findOne(id: number) {
    return this.prisma.resource.findUnique({
      where: { id },
      include: {
        type: true,
        category: true,
        user: true,
      },
    });
  }
}
