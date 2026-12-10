import { Body, Controller, Get, Post } from '@nestjs/common';
import { ComentariosService } from './comentarios.service.js';

@Controller('comentarios')
export class ComentariosController {
  constructor(private readonly comentariosService: ComentariosService) {}

  @Get()
  listar() {
    return this.comentariosService.listar();
  }

  @Post()
  crear(
    @Body()
    body: {
      idUsuario: number;
      idTipoComentario: number;
      contenido: string;
      idComentarioPadre?: number | null;
    },
  ) {
    return this.comentariosService.crear(body);
  }
}
