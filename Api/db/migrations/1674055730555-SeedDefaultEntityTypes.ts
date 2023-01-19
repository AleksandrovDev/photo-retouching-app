import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedDefaultEntityTypes1674055730555 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO "entity_type"("id","name","namePlural") VALUES ('photo', 'Photo','Photos');`,
    );
    await queryRunner.query(
      `INSERT INTO "entity_type"("id","name","namePlural") VALUES ('category', 'Category', 'Categories');`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
