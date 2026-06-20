import { ConfigService } from "@nestjs/config";
import Redis from "ioredis";

const redisRetryStrategy = (times: number) => Math.min(times * 50, 2000);
const redisReconnectOnError = (err: Error) => {
  if (!err?.message) return false;
  const msg = err.message;
  return msg.includes("ECONNRESET") || msg.includes("ETIMEDOUT") || msg.includes("EPIPE");
};

export const redisProvider = {
  provide: "REDIS_CLIENT",
  useFactory: (configService: ConfigService) => {

    const clusterNodesRaw = configService.get<string>("REDIS_CLUSTER_NODES") ?? "";
    const clusterNodes = clusterNodesRaw
      ? clusterNodesRaw.split(",").map((item) => {
          const [host, port] = item.split(":");
          return { host, port: Number(port) };
        })
      : [];

    const options = {
      password: configService.get<string>("REDIS_PASSWORD"),
      maxRetriesPerRequest: 3,
      retryStrategy: redisRetryStrategy,
      reconnectOnError: redisReconnectOnError,
    } as const;

    const client = clusterNodes.length
      ? new Redis.Cluster(clusterNodes, {
          redisOptions: options,
          enableReadyCheck: false,
          maxRedirections: 16,
          retryDelayOnFailover: 100,
          retryDelayOnClusterDown: 300,
        })
      : new Redis({
          host: configService.get<string>("REDIS_HOST") ?? "127.0.0.1",
          port: Number(configService.get<number>("REDIS_PORT") ?? 6379),
          ...options,
        });

      // helpful debug logs
      const mode = clusterNodes.length ? "cluster" : "single";
      if (clusterNodes.length) {
        console.info("Redis client mode=cluster, nodes=", JSON.stringify(clusterNodes));
      } else {
        console.info(
          "Redis client mode=single, host=",
          configService.get<string>("REDIS_HOST") ?? "127.0.0.1",
          "port=",
          Number(configService.get<number>("REDIS_PORT") ?? 6379),
        );
      }

      client.on("error", (err) => console.error("Redis client error:", err?.message ?? err, err));
      client.on("ready", () => console.info("Redis client ready"));
      client.on("connect", () => console.info("Redis client connecting"));
      client.on("close", () => console.warn("Redis client closed"));
      client.on("end", () => console.warn("Redis client connection ended"));
      client.on("reconnecting", (delay) => console.info("Redis reconnecting (ms)=", delay ?? "auto"));

    return client;
  },
  inject: [ConfigService],
};
