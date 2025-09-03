import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuariosService } from '../usuarios/usuarios.service';
import { Usuario } from '../usuarios/usuario.entity';

@Injectable()
export class AuthService {
  constructor(
    private usuariosService: UsuariosService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usuariosService.findByUsername(username);
    if (!user) throw new UnauthorizedException('Usuario no encontrado');

    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Contraseña incorrecta');

    // omitimos la contraseña en la respuesta
    const { password, ...result } = user;
    return result;
  }

  async login(user: Usuario) {
    const payload = { username: user.username, sub: user.id_usuario, rol: user.rol.descripcion };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
