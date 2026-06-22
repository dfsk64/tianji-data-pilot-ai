import { LoggerModuleAsyncParams } from 'nestjs-pino';
import { ConfigModule, ConfigService } from '@nestjs/config';

export const pinoProvider = (): LoggerModuleAsyncParams => ({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
        return {
            name: "PinoLogger",
            pinoHttp: {
                // 只处理请求层级日志：仅当请求有错误对象时记录 error，
                // 业务错误由异常过滤器通过 logger.error 单独记录。
                customLogLevel: (req, res, err) => err ? 'error' : 'info',
                customErrorMessage: (req, res, err) => `${req.method} ${req.url} failed: ${err.message}`,
                customSuccessMessage: (req, res) => `${req.method} ${req.url} ${res.statusCode}`,
                transport: {
                    targets: [
                        // 开发：控制台彩色日志
                        ...(configService.get('NODE_ENV') === 'development'
                            ? [{ target: 'pino-pretty', options: { singleLine: true, colorize: true } }]
                            : []),
                        // 非开发环境：推送日志到Loki
                        ...((configService.get('NODE_ENV') !== 'development')
                            ? [{
                                target: 'pino-loki',
                                options: {
                                    host: configService.get('LOKI_URL') || 'http://localhost:3100',
                                    batch: true, // 批量发送，减少请求
                                    interval: 1000, // 1秒批量一次
                                    labels: {
                                        service: 'nest-api',
                                        project: 'backend',
                                        node_env: configService.get('NODE_ENV'),
                                    },
                                    json: true,
                                }
                            }]
                            : []),
                    ],
                },
            },
            // 可选：只对特定路由启用
            // forRoutes: [{ path: '*', method: RequestMethod.ALL }],
            // 可选：排除某些路由
            // exclude: [{ path: 'health', method: RequestMethod.GET }],
        }
    },
});