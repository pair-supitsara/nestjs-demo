import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  Body,
  Headers,
  Ip,
} from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get('/:id{/:optional}') // <== This is optional parameter
  public getUsers(@Param('id') params: any, @Query('limit') query: any) {
    console.log(params);
    console.log(query);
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
  public createUsers(
    @Body() body: any,
    @Headers() headers: any,
    @Ip() ip: any) {

    console.log(body);
    console.log(headers);
    console.log(ip);
    return 'you send a post request to create user';
  }
}
