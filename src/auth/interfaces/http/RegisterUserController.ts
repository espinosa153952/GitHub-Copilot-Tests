import { Request, Response, NextFunction } from 'express';
import { RegisterUser } from '../../application/RegisterUser.ts';
import { UserAlreadyExistsError } from '../../domain/UserAlreadyExistsError.ts';
import { HttpError } from '../../../shared/infrastructure/express/errors/HttpError.ts';

export class RegisterUserController {
  constructor(private readonly registerUser: RegisterUser) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new HttpError(400, 'Email and password are required');
      }

      const result = await this.registerUser.execute(email, password);

      res.status(201).json(result);
    } catch (error) {
      if (error instanceof UserAlreadyExistsError) {
        next(new HttpError(409, error.message));
      } else if (error instanceof HttpError) {
        next(error);
      } else {
        next(new HttpError(400, (error as Error).message));
      }
    }
  }
}