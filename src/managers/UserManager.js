import { ExpressHandlebars } from "express-handlebars";
import   fs  from "fs";
import { Router } from "express";



class UserManager {
    constructor(path) {
        this.path = path;
    }   

    getUsers() {
        if (!fs.existsSync(this.path    
)) return [];
        const data = fs.readFileSync(this.path, 'utf-8');
        return JSON.parse(data);
    }   

    saveUsers(users) {
        fs.writeFileSync(this.path, JSON.stringify(users, null, 2));
    }

    addUser(user) {
        const users = this.getUsers();  

        const newUser = {
            id: users.length ? users[users.length - 1].id + 1 : 1,
            ...user
        };      


        users.push(newUser);
        this.saveUsers(users);

        return newUser;
    }

    getUserById(id) {
        const users = this.getUsers();
        return users.find(u => u.id === id);
    }


    updateUser(id, updatedFields) {
        const users = this.getUsers();  

        const index = users.findIndex(u => u.id === id);
        if (index === -1) return null;

        users[index] = {
            ...users[index],   
            ...updatedFields,     
            id                   
        };  

        this.saveUsers(users);
        return users[index];
    }

    deleteUser(id) {
        const users = this.getUsers();

        const index = users.findIndex(u => u.id === id);
        if (index === -1) return false;     

        users.splice(index, 1);

        this.saveUsers(users);
        return true;
    }
}

export default UserManager;