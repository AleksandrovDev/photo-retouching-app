import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { IsNull, Not, Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { User } from './entities/user.entity';
import { ConfigService } from '@nestjs/config';
import { AuthResponse } from './types';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    private readonly jwt: JwtService,
  ) {}

  async signUp(signUpDto: LoginDto): Promise<AuthResponse> {
    const { login, password } = signUpDto;

    const existingUser = await this.userRepository.findOne({
      where: {
        login,
      },
    });

    if (existingUser) {
      throw new ConflictException('This login already exists');
    }

    const hashedPassword = await this.createHash(password);

    const newUser = this.userRepository.create({
      login,
      hashedPassword,
    });

    await this.userRepository.save(newUser);

    const tokens = await this.getTokens(newUser.login);

    await this.updateHashedRefreshToken(login, tokens.refreshToken);

    return {
      ...tokens,
      login: newUser.login,
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const { login, password } = loginDto;

    const user = await this.userRepository.findOne({
      where: {
        login,
      },
    });

    if (!user) {
      throw new ForbiddenException('Wrong credentials');
    }

    const isValidated = await this.validate(user?.hashedPassword, password);

    if (!isValidated) {
      throw new ForbiddenException('Wrong credentials');
      // TODO: Wrap all API calls in UI with try catch and toastify
    }

    const tokens = await this.getTokens(user.login);

    await this.updateHashedRefreshToken(login, tokens.refreshToken);

    return {
      ...tokens,
      login: user.login,
    };
  }

  async logout(login: string) {
    const user = await this.userRepository.findOne({
      where: {
        login,
        hashedRefreshToken: Not(IsNull()),
      },
    });
    console.log(user);

    if (!user) {
      return;
    }

    await this.userRepository.update(
      {
        login: user.login,
      },
      {
        hashedRefreshToken: '',
      },
    );
  }

  async refreshTokens(login: string, refreshToken: string) {
    const user = await this.userRepository.findOne({
      where: {
        login,
      },
    });

    if (!user || !user.hashedRefreshToken) {
      throw new ForbiddenException('Wrong credentials');
    }

    const refreshTokenMatched = await bcrypt.compare(
      refreshToken,
      user.hashedRefreshToken,
    );

    if (!refreshTokenMatched) {
      throw new ForbiddenException('Access denied');
    }
    const tokens = await this.getTokens(user.login);

    await this.updateHashedRefreshToken(login, tokens.refreshToken);

    return {
      ...tokens,
      login: user.login,
    };
  }

  async getTokens(login: string) {
    const jwtAccessToken = await this.jwt.signAsync(
      // TODO: move jwt configs into separate variable
      { login },
      {
        secret: this.configService.get('ACCESS_SECRET_KEY'),
        expiresIn: this.configService.get('accessTokenExpirationPeriod'),
      },
    );

    const jwtRefreshToken = await this.jwt.signAsync(
      { login },
      {
        secret: this.configService.get('REFRESH_SECRET_KEY'),
        expiresIn: this.configService.get('refreshTokenExpirationPeriod'),
      },
    );

    return {
      refreshToken: jwtRefreshToken,
      accessToken: jwtAccessToken,
    };
  }

  async updateHashedRefreshToken(login: string, refreshToken: string) {
    const hash = await this.createHash(refreshToken);

    await this.userRepository.update(
      {
        login,
      },
      {
        hashedRefreshToken: hash,
      },
    );
  }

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
