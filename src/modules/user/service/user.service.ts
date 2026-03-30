import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserRepository } from '../repository/user.repository';
import { UserMapper } from '../mapper/user.mapper';
import { BaseService } from 'src/common/services/base.service';
import { User } from '../schema/user.schema';

@Injectable()
export class UserService extends BaseService<User> {
  constructor(
    private readonly userRepo: UserRepository
  ) {
    super(userRepo);
  }

  async create(dto: CreateUserDto) {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) throw new BadRequestException('Email already exists');

    const user = await this.userRepo.create(dto);
    return UserMapper.toResponse(user);
  }

  async findAll() {
    const users = await this.userRepo.findAll();
    return users.map(UserMapper.toResponse);
  }

  async delete(id: string) {
    await this.userRepo.softDelete(id);
    return { message: "Deleted successfully" };
  }
}

