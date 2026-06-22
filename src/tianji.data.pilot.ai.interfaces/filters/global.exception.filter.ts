import { ArgumentsHost, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { BizResult } from "src/tianji.data.pilot.ai.application/models/biz.result";
import { BizCodeEnum } from "src/tianji.data.pilot.ai.shared/enumerations/biz.code.enum";
import { UserDomainException } from "src/tianji.data.pilot.ai.shared/exceptions/user.domian.exception";
import { PinoLogger } from 'nestjs-pino';

export class GlobalExceptionFilter implements ExceptionFilter {
    constructor(private readonly logger: PinoLogger) {}
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();

        let status = HttpStatus.OK;

        if (exception instanceof HttpException) {
            status = exception.getStatus() || HttpStatus.INTERNAL_SERVER_ERROR;
        }

        if (exception instanceof UserDomainException) {
            this.logger.error({ exception }, '业务异常');
            response.status(status).json(BizResult.error(exception.code, exception.message));
            return;
        }

        this.logger.error({ exception }, '系统异常');
        response.status(status).json(BizResult.error(BizCodeEnum.FAIL, '系统异常'));
    }
}