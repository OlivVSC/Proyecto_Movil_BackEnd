import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Usuario } from './usuario_entity.js';
import { TipoComentario } from './tipo_comentario_entity.js';

@Entity('comentario')
export class Comentario {
  @PrimaryGeneratedColumn({ name: 'id_comentario' })
  idComentario: number;

  @Column({ name: 'id_usuario', type: 'int' })
  idUsuario: number;

  @Column({ name: 'id_tipo_comentario', type: 'int' })
  idTipoComentario: number;

  @Column({ name: 'id_comentario_padre', type: 'int', nullable: true })
  idComentarioPadre: number | null;

  @Column({ type: 'text' })
  contenido: string;

  @CreateDateColumn({ name: 'fecha_creacion', type: 'timestamp' })
  fechaCreacion: Date;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @ManyToOne(() => TipoComentario, (tipo) => tipo.comentarios)
  @JoinColumn({ name: 'id_tipo_comentario' })
  tipoComentario: TipoComentario;

  @ManyToOne(() => Comentario, (comentario) => comentario.respuestas, { nullable: true })
  @JoinColumn({ name: 'id_comentario_padre' })
  comentarioPadre: Comentario | null;

  @OneToMany(() => Comentario, (comentario) => comentario.comentarioPadre)
  respuestas: Comentario[];
}
