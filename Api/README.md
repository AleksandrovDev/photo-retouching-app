## Create develompment.env file

## Migrations
To create new migration run npm run migration:create --name=nameOfMigration

To generate new migration run  npm run migration:generate --name=nameOfMigration

## Database set up
Use docker
docker pull postgres
docker run --name some-postgres -e POSTGRES_USER=myusername -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres

run npm run migration:run