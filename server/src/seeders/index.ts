import DatabaseSeeder from "./database-seeder";

export default class Seeder {
  public static async run() {
    console.log("🌱[Server]: Running seeders");
    await DatabaseSeeder.run();
  }
}
