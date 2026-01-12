import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import { SigninDto } from './dto/signin.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  private async generateTokens(userId: number, email: string) {
    const payload = { sub: userId, email };

    // Access token (kısa süreli)
    const accessTokenExpiresIn = this.configService.get<string>('JWT_EXPIRES_IN') ?? '15m';
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: accessTokenExpiresIn,
    } as any);

    // Refresh token (uzun süreli)
    const refreshTokenSecret = this.configService.get<string>('JWT_REFRESH_SECRET') || 
                               this.configService.get<string>('JWT_SECRET') || 'your-secret-key';
    const refreshTokenExpiresIn = this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') ?? '7d';
    const refreshToken = this.jwtService.sign(payload, {
      secret: refreshTokenSecret,
      expiresIn: refreshTokenExpiresIn,
    } as any);

    // Refresh token'ı veritabanına kaydet
    await this.usersService.updateRefreshToken(userId, refreshToken);

    return { accessToken, refreshToken };
  }

  async signup(signupDto: SignupDto) {
    try {
      // Kullanıcıyı oluştur (UsersService zaten email kontrolü yapıyor)
      const user = await this.usersService.create(signupDto);

      // Token'ları oluştur
      const { accessToken, refreshToken } = await this.generateTokens(
        user.id,
        user.email,
      );

      return {
        access_token: accessToken,
        refresh_token: refreshToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw error;
    }
  }

  async signin(signinDto: SigninDto) {
    // Kullanıcıyı email ile bul
    const user = await this.usersService.findByEmail(signinDto.email);

    if (!user) {
      throw new UnauthorizedException('Email veya şifre hatalı');
    }

    // Şifreyi kontrol et
    const isPasswordValid = await bcrypt.compare(
      signinDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Email veya şifre hatalı');
    }

    // Token'ları oluştur
    const { accessToken, refreshToken } = await this.generateTokens(
      user.id,
      user.email,
    );

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  async refresh(refreshTokenDto: RefreshTokenDto) {
    try {
      // Refresh token'ı doğrula
      const payload = this.jwtService.verify(refreshTokenDto.refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 
               this.configService.get<string>('JWT_SECRET') || 'your-secret-key',
      });

      // Veritabanında refresh token'ı kontrol et
      const user = await this.usersService.findByRefreshToken(
        refreshTokenDto.refreshToken,
      );

      if (!user || user.id !== payload.sub) {
        throw new UnauthorizedException('Geçersiz refresh token');
      }

      // Yeni token'lar oluştur
      const { accessToken, refreshToken: newRefreshToken } =
        await this.generateTokens(user.id, user.email);

      return {
        access_token: accessToken,
        refresh_token: newRefreshToken,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Geçersiz refresh token');
    }
  }

  async logout(userId: number): Promise<void> {
    // Refresh token'ı veritabanından sil
    await this.usersService.updateRefreshToken(userId, null);
  }
}
