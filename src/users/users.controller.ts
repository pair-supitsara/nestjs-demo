import { Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get('/{:id}')
  public getUsers() {
    return [
      {
        id: 1,
        name: 'John Doe',
      },
      {
        id: 2,
        name: 'Jane Doe',
      },
    ];
  }

  @Post()
  public createUsers() {
    return 'you send a post request to create user';
  }
}
