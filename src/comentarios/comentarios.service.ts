import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comentario } from '../entities/comentario_entity.js';

@Injectable()
export class ComentariosService {
  constructor(
    @InjectRepository(Comentario)
    private readonly comentarioRepo: Repository<Comentario>,
  ) {}

  async listar() {
    const todos = await this.comentarioRepo.find({
      relations: { usuario: true, tipoComentario: true },
      order: { fechaCreacion: 'ASC' },
    });

    const principales = todos
      .filter((c) => c.idComentarioPadre === null)
      .reverse();

    return principales.map((c) => ({
      idComentario: c.idComentario,
      autor: c.usuario?.nombreUsuario || 'Comandante',
      categoria: c.tipoComentario?.nombre || 'Estrategia',
      contenido: c.contenido,
      fechaCreacion: c.fechaCreacion,
      respuestas: todos
        .filter((r) => r.idComentarioPadre === c.idComentario)
        .map((r) => ({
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
