import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongooseModuleOptions, MongooseOptionsFactory } from "@nestjs/mongoose";

@Injectable()
export class DatabaseService implements MongooseOptionsFactory {
  constructor(private configService: ConfigService) { }

  createMongooseOptions(): MongooseModuleOptions {
    const db = this.configService.get<{ uri: string }>("database");

    return {
      uri: db.uri
    }
  }
}