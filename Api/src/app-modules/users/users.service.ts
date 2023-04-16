import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(loginDto: LoginDto, jwt: JwtService) {
    const { login, password } = loginDto;
    // TODO: Add validation here

    // const t = await this.createHash(password);
    // console.log(t);
    const user = await this.userRepository.findOne({
      where: {
        login: login,
      },
    });

    if (!user) {
      return 'No such user';
    }

    const isValidated = await this.validate(user?.hashedPassword, password);

    if (!isValidated) {
      return 'wrong password'; // TODO: Add normal response
      // TODO: Implement toastify with notifications
    }

    const jwtToken = jwt.sign(loginDto);

    // return jwt here and set it in the auth header
    // TODO: protect admin spa endpoints with jwt
    return { login: user.login, token: jwtToken };
  }

  async refreshTokens(refreshTokenDto: LoginDto) {}

  private async createHash(password: string) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    return hash;
  }

  private async validate(hash: string, password: string) {
    return bcrypt
      .compare(password, hash)
      .catch((err) => console.log(err.message));
  }
}
