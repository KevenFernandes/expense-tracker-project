import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CommonModule } from './common/common.module';
import { ExpenseModule } from './expense/expense.module';
import { AccountModule } from './account/account.module';
import { CategoryModule } from './category/category.module';

@Module({
  imports: [
    AuthModule,
    UserModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
        connectionFactory: (connection: Connection) => {
          connection.on('error', () =>
            console.log('Erro na conexão com banco de dados.'),
          );
          connection.on('connected', () =>
            console.log('Conexão com banco de dados estabelecida com sucesso!'),
          );
          connection.on('open', () =>
            console.log('Banco de dados pronto para operações.'),
          );
          connection.on('disconnected', () =>
            console.log('Conexão perdida com o banco de dados!'),
          );
          connection.on('reconnected', () =>
            console.log('Banco de dados reconectando.'),
          );
          connection.on('disconnecting', () =>
            console.log('Banco de dados desconectando...'),
          );

          return connection;
        },
      }),

      inject: [ConfigService],
    }),
    CommonModule,
    ExpenseModule,
    AccountModule,
    CategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
