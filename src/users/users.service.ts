import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async signup(createuserDto: CreateUserDto) {
    const existingUser = await this.userRepo.findOne({
      where: { email: createuserDto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(createuserDto.password, 10);
    const storedUser = {
      name: createuserDto.name,
      email: createuserDto.email,
      password: hashedPassword,
      address: createuserDto.address,
    };

    const user = this.userRepo.create(storedUser);
    return this.userRepo.save(user);
  }

  async findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  async updateRefreshToken(userId: number, refreshToken: any) {
    await this.userRepo.update(userId, { refreshToken });
  }
}
