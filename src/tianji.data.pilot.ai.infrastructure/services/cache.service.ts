import { Inject, Injectable } from "@nestjs/common";
import Redis, { Cluster } from "ioredis";
import { ICacheService } from "src/tianji.data.pilot.ai.application/interfaces/cache.interface.service";

@Injectable()
export class CacheService implements ICacheService {
    constructor(
        @Inject('REDIS_CLIENT') private readonly redisClient: Redis | Cluster
    ) { }

    async set(key: string, value: string, ttl: number) {
        await this.redisClient.set(key, value, 'EX', ttl);
    }

    async get(key: string) {
        return await this.redisClient.get(key);
    }
}