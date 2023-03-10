import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedAdminUser1678040828173 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO "user"("login", "password") VALUES ('admin@aleksandrova-retouch.com', '$2b$10$u.2z/kkzazMF1NJJaemY.OUU.0MVJnLJr2y9.ggsldPOcePOm0TEW');`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
