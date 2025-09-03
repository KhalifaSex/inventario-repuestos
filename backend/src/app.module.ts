import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepuestosModule } from './repuestos/repuestos.module';
import { AppController } from './app.controller';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'db.dvhpxujlbalylyxlagug.supabase.co',
    port: 5432,
    username: 'postgres',
    password: '210498act',
    database: 'postgres',
    ssl: { rejectUnauthorized: false },
    autoLoadEntities: true,
    synchronize: true,
  }),

    RepuestosModule,

    UsuariosModule,

    AuthModule,

    RolesModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
