import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ConfigService } from '@nestjs/config';
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          database: config.get<string>('DB_DATABASE'),
          entities: [__dirname + '/../**/*.entity.js'],
          host: config.get<string>('DB_HOST'),
          logging: ['error'],
          password: config.get<string>('DB_PASSWORD'),
          port: config.get<number>('DB_PORT'),
          ssl: config.get<string>('DB_SSL') === 'true', // default false for database localhost, if connect to database cloud server, set it = true
          synchronize: config.get<string>('SYNCHRONIZE_MODE') !== 'false', // default true, auto sync schema to database
          type: 'postgres',
          username: config.get<string>('DB_USERNAME'),
        };
      },
    } as any),
    ProductsModule,

    // database connection
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
