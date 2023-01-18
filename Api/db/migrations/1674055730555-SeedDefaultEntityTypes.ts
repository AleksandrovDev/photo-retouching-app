import { MigrationInterface, QueryRunner } from "typeorm"

export class SeedDefaultEntityTypes1674055730555 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "entity_type" ("id", "name")
            VALUES (photo, photo)`,
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
