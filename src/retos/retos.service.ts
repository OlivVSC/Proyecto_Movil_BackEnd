import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RetoUsuario } from '../entities/reto_usuario_entity.js';

@Injectable()
export class RetosService {
  constructor(
    @InjectRepository(RetoUsuario)
    private readonly retoRepo: Repository<RetoUsuario>,
  ) {}

  async obtenerPorUsuario(idUsuario: number) {
    const registros = await this.retoRepo.find({ where: { idUsuario } });
    return registros.map((r) => r.codigoReto);
  }

  async toggleReto(idUsuario: number, codigoReto: string) {
    const existente = await this.retoRepo.findOne({
      where: { idUsuario, codigoReto },
    });

    if (existente) {
      await this.retoRepo.remove(existente);
      return { completado: false, codigoReto };
    }

    const nuevo = this.retoRepo.create({ idUsuario, codigoReto });
    await this.retoRepo.save(nuevo);
    return { completado: true, codigoReto };
  }
}
