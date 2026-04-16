import { Request, Response, NextFunction } from 'express';
import { LoginUser } from '../../application/LoginUser.ts';
import { InvalidCredentialsError } from '../../domain/InvalidCredentialsError.ts';
import { HttpError } from '../../../shared/infrastructure/express/errors/HttpError.ts';

export class LoginUserController {
  constructor(private readonly loginUser: LoginUser) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new HttpError(400, 'Email and password are required');
      }

      const result = await this.loginUser.execute(email, password);

      res.status(200).json(result);
    } catch (error) {
      if (error instanceof InvalidCredentialsError) {
        next(new HttpError(401, error.message));
      } else if (error instanceof HttpError) {
        next(error);
      } else {
        next(new HttpError(400, (error as Error).message));
      }
    }
  }
}