export class UserInfo {
    id: number;
    username: string;
    email: string;

    constructor(id?: number, username?: string, email?: string) {
        this.id = id ?? 0;
        this.username = username ?? '';
        this.email = email ?? '';
    }
}