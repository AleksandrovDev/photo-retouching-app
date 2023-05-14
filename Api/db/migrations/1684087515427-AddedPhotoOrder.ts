import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedPhotoOrder1684087515427 implements MigrationInterface {
    name = 'AddedPhotoOrder1684087515427'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "photo" ADD "order" integer NOT NULL DEFAULT 0`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "photo" DROP COLUMN "order"`);
    }

}
