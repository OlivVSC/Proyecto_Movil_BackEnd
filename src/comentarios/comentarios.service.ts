import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Comentario } from '../entities/comentario_entity.js';
import { TipoComentario } from '../entities/tipo_comentario_entity.js';

@Injectable()
export class ComentariosService {
  constructor(
    @InjectRepository(Comentario)
    private readonly comentarioRepo: Repository<Comentario>,
    @InjectRepository(TipoComentario)
    private readonly tipoRepo: Repository<TipoComentario>,
  ) {}

  async listar() {
    const principales = await this.comentarioRepo.find({
      where: { idComentarioPadre: IsNull() },
      relations: {
        usuario: true,
        tipoComentario: true,
        respuestas: {
          usuario: true,
        },
      },
      order: {
        fechaCreacion: 'DESC',
        respuestas: {
          fechaCreacion: 'ASC',
        },
      },
    });

    return principales.map((c) => ({
      idComentario: c.idComentario,
      autor: c.usuario?.nombreUsuario || 'Comandante',
      categoria: c.tipoComentario?.nombre || 'Estrategia',
      contenido: c.contenido,
      fechaCreacion: c.fechaCreacion,
      respuestas: (c.respuestas || []).map((r) => ({
        idComentario: r.idComentario,
        autor: r.usuario?.nombreUsuario || 'Comandante',
        contenido: r.contenido,
        fechaCreacion: r.fechaCreacion,
      })),
    }));
  }

  async crear(datos: {
    idUsuario: number;
    idTipoComentario: number;
    contenido: string;
    idComentarioPadre?: number | null;
  }) {
    const nuevo = this.comentarioRepo.create({
      idUsuario: datos.idUsuario,
      idTipoComentario: datos.idTipoComentario || 1,
      contenido: datos.contenido,
      idComentarioPadre: datos.idComentarioPadre ?? null,
    });

    return this.comentarioRepo.save(nuevo);
  }
}
