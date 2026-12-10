import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RetoUsuario } from '../entities/reto_usuario_entity.js';
import { RetosController } from './retos.controller.js';
import { RetosService } from './retos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([RetoUsuario])],
  controllers: [RetosController],
  providers: [RetosService],
})
export class RetosModule {}
