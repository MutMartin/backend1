import { Router } from "express";
const router = Router();
import UserManager from "../managers/UserManager.js";
const userManager = new UserManager('./data/users.json');

router.get('/', (req, res) => {
    res.json(userManager.getUsers());
});

router.get('/:uid', (req, res) => {
    const userId = parseInt(req.params.uid);
     const user = userManager.getUserById(userId);
    user
        ? res.json(user)
        : res.status(404).send('No encontrado');
});

router.post('/', (req, res) => {
    const newUser = userManager.addUser({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    });

    res.status(201).json(newUser);
});
router.put('/:uid', (req, res) => {
    const userId = parseInt(req.params.uid);
    const updatedUser = userManager.updateUser(userId, req.body);
    if (!updatedUser) {
        return res.status(404).send('Usuario no encontrado');
    }
    res.json(updatedUser);
});

router.delete('/:uid', (req, res) => {
    const userId = parseInt(req.params.uid);
    const deleted = userManager.deleteUser(userId);
    if (!deleted) {
        return res.status(404).send('Usuario no encontrado');
    }
    res.send('Usuario eliminado correctamente');
});
export default router;