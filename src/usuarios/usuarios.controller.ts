import { Controller, Post, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post('registro')
  registrar(@Body() body: { nombreUsuario: string; correo: string; contrasena: string }) {
    return this.usuariosService.registrar(body);
  }

  @Post('login')
  login(@Body() body: { correo: string; contrasena: string }) {
    return this.usuariosService.login(body);
  }
}
