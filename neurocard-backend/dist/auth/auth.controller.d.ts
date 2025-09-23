import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(createUserDto: CreateUserDto): Promise<Omit<import("../users/entities/user.entity").User, "passwordHash">>;
    login(req: any): Promise<{
        access_token: any;
    }>;
}
