import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../entities/usuario_entity.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  async registrar(datos: { nombreUsuario: string; correo: string; contrasena: string }) {
    const existe = await this.usuarioRepo.findOne({
      where: [{ correo: datos.correo }, { nombreUsuario: datos.nombreUsuario }],
    });

    if (existe) {
      throw new ConflictException('El correo o nombre de usuario ya existe.');
    }

    const hash = await bcrypt.hash(datos.contrasena, 10);

    const nuevoUsuario = this.usuarioRepo.create({
      nombreUsuario: datos.nombreUsuario,
      correo: datos.correo,
      contrasenaHash: hash,
      idRol: 2,
    });

    const guardado = await this.usuarioRepo.save(nuevoUsuario);

    return {
      mensaje: 'Usuario registrado con éxito',
      usuario: {
        idUsuario: guardado.idUsuario,
        nombreUsuario: guardado.nombreUsuario,
        correo: guardado.correo,
      },
    };
  }

  async login(datos: { correo: string; contrasena: string }) {
    const usuario = await this.usuarioRepo.findOne({
      where: { correo: datos.correo },
      relations: { rol: true },
    });

    if (!usuario) {
      throw new UnauthorizedException('Correo o contraseña incorrectos.');
    }

    const valida = await bcrypt.compare(datos.contrasena, usuario.contrasenaHash);
    if (!valida) {
      throw new UnauthorizedException('Correo o contraseña incorrectos.');
    }

    const payload = { sub: usuario.idUsuario, nombreUsuario: usuario.nombreUsuario };

    return {
      mensaje: 'Inicio de sesión exitoso',
      access_token: this.jwtService.sign(payload),
      usuario: {
        idUsuario: usuario.idUsuario,
        nombreUsuario: usuario.nombreUsuario,
        correo: usuario.correo,
        rol: usuario.rol?.nombre || 'usuario',
      },
    };
  }
}
