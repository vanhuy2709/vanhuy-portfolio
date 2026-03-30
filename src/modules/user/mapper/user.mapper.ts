import { User } from "../schema/user.schema";

export class UserMapper {
  static toResponse(user: User) {
    return {
      id: (user as any)._id,
      name: user.name,
      email: user.email
    }
  }
}