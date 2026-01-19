import { PrismaService } from "src/database/prisma.service"
import { UserApiRepository } from "../user-api-repository"
import { randomUUID } from "node:crypto"
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaUserApiRepository implements UserApiRepository {
    constructor(private prisma: PrismaService) {}

    async create(name: string, userFunction: string): Promise<void> {
        await this.prisma.usuarioApi.create({
            data: {
                id: randomUUID(),
                name,
                function: userFunction,
            },
        });
    }

}