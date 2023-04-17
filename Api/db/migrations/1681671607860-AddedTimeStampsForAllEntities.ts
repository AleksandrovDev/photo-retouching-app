import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedTimeStampsForAllEntities1681671607860
  implements MigrationInterface
{
  name = 'AddedTimeStampsForAllEntities1681671607860';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "category" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "category" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(`ALTER TABLE "photo" ADD "deletedDate" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "user" ADD "deletedDate" TIMESTAMP`);
    await queryRunner.query(
      `ALTER TABLE "entity_type" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "entity_type" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "entity_type" ADD "deletedDate" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ALTER COLUMN "description" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ALTER COLUMN "linkBefore" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ALTER COLUMN "linkAfter" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "photo" ALTER COLUMN "linkAfter" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ALTER COLUMN "linkBefore" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ALTER COLUMN "description" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "entity_type" DROP COLUMN "deletedDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "entity_type" DROP COLUMN "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "entity_type" DROP COLUMN "createdAt"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "deletedDate"`);
    await queryRunner.query(`ALTER TABLE "photo" DROP COLUMN "deletedDate"`);
    await queryRunner.query(`ALTER TABLE "photo" DROP COLUMN "updatedAt"`);
    await queryRunner.query(`ALTER TABLE "photo" DROP COLUMN "createdAt"`);
    await queryRunner.query(`ALTER TABLE "category" DROP COLUMN "updatedAt"`);
    await queryRunner.query(`ALTER TABLE "category" DROP COLUMN "createdAt"`);
  }
}
