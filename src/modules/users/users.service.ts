import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByEmail(mail: string) {
    return this.prisma.user.findUnique({
      where: { mail },
      include: { role: true },
    });
  }

  async create(data: any) {
    const { role_id, roleId, ...cleanData } = data;
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.prisma.user.create({
      data: {
        ...cleanData,
        password: hashedPassword,
      },
      include: { role: true },
    });
  }

  async createWithDefaultRole(data: any) {
    const defaultRole = await this.prisma.role.findUnique({
      where: { name: 'User' },
    });

    if (!defaultRole) {
      throw new Error("Default role 'User' not found. Please run seed.");
    }

    const { role_id, roleId, ...userData } = data;

    return this.create({
      ...userData,
      role: { connect: { id: defaultRole.id } },
    });
  }

  // --- privileged_admin methods ---
  async changeUserAccountState(id: number, isActive: boolean) {
    return this.prisma.user.update({
      where: { id },
      data: { isActive },
    });
  }

  async getUsersStats(filterParams: any) {
    // Logique simplifiée pour les stats
    const total = await this.prisma.user.count();
    const active = await this.prisma.user.count({ where: { isActive: true } });
    return { total, active, filterParams };
  }

  async exportStat() {
    return { message: 'Export des statistiques généré' };
  }

  // --- User / Citoyen methods ---
  async addToFavorite(userId: number, resourceId: number) {
    return this.prisma.favorite.upsert({
      where: {
        userId_resourceId: { userId, resourceId },
      },
      update: {},
      create: { userId, resourceId },
    });
  }

  async removeFromFavorite(userId: number, resourceId: number) {
    return this.prisma.favorite.deleteMany({
      where: { userId, resourceId },
    });
  }

  async findFavorites(userId: number) {
    return this.prisma.favorite.findMany({
      where: { userId },
      include: {
        resource: {
          include: { type: true, category: true, user: true },
        },
      },
    });
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: { role: true },
      orderBy: { name: 'asc' },
    });
    return users;
  }

  async searchUsers(query: string) {
    return this.prisma.user.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { mail: { contains: query, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        name: true,
        mail: true,
      },
      take: 10,
    });
  }

  async updateRole(userId: number, roleName: string) {
    const role = await this.prisma.role.findUnique({
      where: { name: roleName },
    });
    if (!role) throw new Error(`Role ${roleName} not found`);

    return this.prisma.user.update({
      where: { id: userId },
      data: { roleId: role.id },
      include: { role: true },
    });
  }

  // --- SuperAdmin methods ---
  async createAdminAccount(data: any) {
    const role = await this.prisma.role.findUnique({ where: { name: 'Admin' } });
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.prisma.user.create({
      data: { ...data, password: hashedPassword, roleId: role?.id },
    });
  }

  async createModoAccount(data: any) {
    const role = await this.prisma.role.findUnique({ where: { name: 'Moderator' } });
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.prisma.user.create({
      data: { ...data, password: hashedPassword, roleId: role?.id },
    });
  }
}
