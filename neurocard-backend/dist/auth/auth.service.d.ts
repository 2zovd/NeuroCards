import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from '../users/entities/user.entity';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(createUserDto: CreateUserDto): Promise<Omit<User, 'passwordHash'>>;
    validateUser(email: string, pass: string): Promise<Omit<User, 'passwordHash'> | null>;
    login(user: User): Promise<{
        access_token: any;
    }>;
}
