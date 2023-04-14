import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialCreation1638459127839 implements MigrationInterface {
  name = 'InitialCreation1638459127839';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "entity_type" ("identity" uuid NOT NULL DEFAULT uuid_generate_v4(), "id" character varying NOT NULL, "name" character varying NOT NULL, "namePlural" character varying NOT NULL, CONSTRAINT "PK_1c6fc7b4eb0a7055fab91d42048" PRIMARY KEY ("identity"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "photo" ("identity" uuid NOT NULL DEFAULT uuid_generate_v4(), "id" character varying NOT NULL, "name" character varying NOT NULL, "model" character varying, "photographer" character varying, "description" character varying NOT NULL, "linkBefore" character varying, "linkAfter" character varying, "categoryIdentity" uuid, CONSTRAINT "PK_9e60baeca8c05160dc6dc6f966a" PRIMARY KEY ("identity"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "category" ("identity" uuid NOT NULL DEFAULT uuid_generate_v4(), "id" character varying NOT NULL, "name" character varying NOT NULL, "deletedDate" TIMESTAMP, CONSTRAINT "PK_3160ca86a6e088fd837b25f8f3d" PRIMARY KEY ("identity"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user" ("identity" uuid NOT NULL DEFAULT uuid_generate_v4(), "login" character varying NOT NULL, "password" character varying NOT NULL, CONSTRAINT "PK_feed62e99fa47b221331fa53069" PRIMARY KEY ("identity"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "photo" ADD CONSTRAINT "FK_f2e528e178fc9f13cb58a3ec7a4" FOREIGN KEY ("categoryIdentity") REFERENCES "category"("identity") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "photo" DROP CONSTRAINT "FK_f2e528e178fc9f13cb58a3ec7a4"`,
    );
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`DROP TABLE "category"`);
    await queryRunner.query(`DROP TABLE "photo"`);
    await queryRunner.query(`DROP TABLE "entity_type"`);
  }
}
