
import { MigrationInterface, QueryRunner } from "typeorm";

export class AddBalanceAndIsDeleted1794585004634 implements MigrationInterface {
    name = 'AddBalanceAndIsDeleted1794585004634'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "balance" character varying NOT NULL DEFAULT '0'`);
        await queryRunner.query(`COMMENT ON COLUMN "user"."balance" IS 'Баланс пользователя'`);

        await queryRunner.query(`ALTER TABLE "user" ADD "isDeleted" boolean DEFAULT false`);
        await queryRunner.query(`COMMENT ON COLUMN "user"."isDeleted" IS 'Был ли удален аккаунт'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "isDeleted"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "balance"`);
    }
}
