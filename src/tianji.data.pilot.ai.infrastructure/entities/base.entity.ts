import { CreateDateColumn, UpdateDateColumn } from 'typeorm';

export class BaseEntity {

    @CreateDateColumn({ type: 'datetime', name: 'create_time', default: () => 'CURRENT_TIMESTAMP' })
    createTime!: Date;

    @UpdateDateColumn({ type: 'datetime', name: 'update_time', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updateTime!: Date;
}
