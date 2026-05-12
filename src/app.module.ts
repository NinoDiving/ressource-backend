import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';
import { ResourcesModule } from './modules/resources/resources.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { CommentsModule } from './modules/comments/comments.module';
import { MessagesModule } from './modules/messages/messages.module';
import { ConversationsModule } from './modules/conversations/conversations.module';
import { AuthModule } from './modules/auth/auth.module';
import { TypesModule } from './modules/types/types.module';
import { UploadModule } from './modules/upload/upload.module';
import { LoggerMiddleware } from './middleware/logger.middleware';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    RolesModule,
    ResourcesModule,
    CategoriesModule,
    CommentsModule,
    MessagesModule,
    ConversationsModule,
    AuthModule,
    TypesModule,
    UploadModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
