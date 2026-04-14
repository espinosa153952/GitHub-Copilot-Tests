import { Router } from 'express';
import { UserController } from './adapters/in/UserController';
import { UserService } from './application/UserService';
import { InMemoryUserRepository } from './adapters/out/InMemoryUserRepository';

const router = Router();
const userRepository = new InMemoryUserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.get('/users', userController.getUsers.bind(userController));
router.get('/users/:id', userController.getUserById.bind(userController));

export default router;
