import { Router } from 'express';
import { RegisterUserController } from './RegisterUserController.ts';
import { LoginUserController } from './LoginUserController.ts';
import { AuthenticateTokenController } from './AuthenticateTokenController.ts';
import { RegisterUser } from '../../application/RegisterUser.ts';
import { LoginUser } from '../../application/LoginUser.ts';
import { AuthenticateToken } from '../../application/AuthenticateToken.ts';
import { InMemoryUserRepository } from '../../infrastructure/InMemoryUserRepository.ts';
import { InMemoryTokenRepository } from '../../infrastructure/InMemoryTokenRepository.ts';

const userRepository = new InMemoryUserRepository();
const tokenRepository = new InMemoryTokenRepository();
const registerUser = new RegisterUser(userRepository);
const loginUser = new LoginUser(userRepository, tokenRepository);
const authenticateToken = new AuthenticateToken(tokenRepository, userRepository);
const registerUserController = new RegisterUserController(registerUser);
const loginUserController = new LoginUserController(loginUser);
const authenticateTokenController = new AuthenticateTokenController(authenticateToken);

const authRouter = Router();

authRouter.post('/register', (req, res, next) => registerUserController.handle(req, res, next));
authRouter.post('/login', (req, res, next) => loginUserController.handle(req, res, next));
authRouter.get('/me', (req, res, next) => authenticateTokenController.handle(req, res, next));

export { authRouter };