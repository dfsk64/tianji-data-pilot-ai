import { BizCodeEnum } from "src/tianji.data.pilot.ai.shared/enumerations/biz.code.enum";

export class BizResult<T> {
    code!: string;
    message!: string;
    data!: T;

    static success<T>(data: T) {
        const res = new BizResult<T>();
        res.code = BizCodeEnum.SUCCESS;
        res.message = "成功";
        res.data = data;
        return res;
    }

    static error(code: string, message: string) {
        const res = new BizResult<any>();
        res.code = code;
        res.message = message;
        return res;
    }
}