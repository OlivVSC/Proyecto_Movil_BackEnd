import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Usuario } from './usuario_entity.js';

@Entity('reto_usuario')
export class RetoUsuario {
  @PrimaryGeneratedColumn({ name: 'id_reto_usuario' })
  idRetoUsuario: number;

  @Column({ name: 'id_usuario', type: 'int' })
  idUsuario: number;

  @Column({ name: 'codigo_reto', type: 'varchar', length: 50 })
  codigoReto: string;

  @CreateDateColumn({ name: 'fecha_completado', type: 'timestamp' })
  fechaCompletado: Date;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;
}
