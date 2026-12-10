import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { RetosService } from './retos.service.js';

@Controller('retos')
export class RetosController {
  constructor(private readonly retosService: RetosService) {}

  @Get(':idUsuario')
  obtenerPorUsuario(@Param('idUsuario', ParseIntPipe) idUsuario: number) {
    return this.retosService.obtenerPorUsuario(idUsuario);
  }

  @Post('toggle')
  toggleReto(@Body() body: { idUsuario: number; codigoReto: string }) {
    return this.retosService.toggleReto(body.idUsuario, body.codigoReto);
  }
}
