import { Request, Response, NextFunction } from 'express';
import { AuthenticateToken } from '../../application/AuthenticateToken.ts';
import { InvalidTokenError } from '../../domain/InvalidTokenError.ts';
import { HttpError } from '../../../shared/infrastructure/express/errors/HttpError.ts';

export class AuthenticateTokenController {
  constructor(private readonly authenticateToken: AuthenticateToken) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new HttpError(401, 'Authorization header missing or invalid');
      }

      const token = authHeader.substring(7); // Remove 'Bearer '

      const result = await this.authenticateToken.execute(token);

      res.status(200).json(result);
    } catch (error) {
      if (error instanceof InvalidTokenError) {
        next(new HttpError(401, error.message));
      } else if (error instanceof HttpError) {
        next(error);
      } else {
        next(new HttpError(500, (error as Error).message));
      }
    }
  }
}