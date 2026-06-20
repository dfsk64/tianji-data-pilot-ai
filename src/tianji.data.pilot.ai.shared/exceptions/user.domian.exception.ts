import { HttpException, HttpStatus } from "@nestjs/common";

export class UserDomainException extends HttpException {

    code!: string;
    message!: string;

    constructor(code: string, message: string) {
        super({ code, message }, HttpStatus.OK);
        this.code = code;
        this.message = message;        
    }
}