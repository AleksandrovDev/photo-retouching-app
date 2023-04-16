import { MigrationInterface, QueryRunner } from "typeorm";

export class migrations1681559807272 implements MigrationInterface {
    name = 'migrations1681559807272'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "password" TO "hashedPassword"`);
        await queryRunner.query(`ALTER TABLE "user" ADD "hashedRefreshToken" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "hashedRefreshToken"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "hashedPassword" TO "password"`);
    }

}
