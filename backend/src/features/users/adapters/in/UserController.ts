import { Request, Response } from 'express';
import { UserServicePort } from '../../ports/UserServicePort';

export class UserController {
  constructor(private readonly userService: UserServicePort) {}

  async getUsers(req: Request, res: Response): Promise<void> {
    const users = await this.userService.getUsers();
    res.json(users);
  }

  async getUserById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const user = await this.userService.getUserById(id);
    if (!user) {
      res.status(404).json({ error: 'Usuario no encontrado' });
      return;
    }

    res.json(user);
  }
}
