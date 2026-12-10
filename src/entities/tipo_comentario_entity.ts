import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Comentario } from './comentario_entity.js';

@Entity('tipo_comentario')
export class TipoComentario {
  @PrimaryGeneratedColumn({ name: 'id_tipo_comentario' })
  idTipoComentario: number;

  @Column({ type: 'varchar', length: 50 })
  nombre: string;

  @OneToMany(() => Comentario, (comentario) => comentario.tipoComentario)
  comentarios: Comentario[];
}
