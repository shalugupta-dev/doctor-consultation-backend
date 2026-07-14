const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/jwt");


// Register User
const registerUser = async (data) => {

    const { name, email, password, role } = data;


    const existingUser = await prisma.user.findUnique({
        where: {
            email
        }
    });


    if (existingUser) {
        throw new Error("Email already registered");
    }


    const hashedPassword = await bcrypt.hash(password, 10);


    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role
        }
    });


    return user;
};



// Login User
const loginUser = async (email, password) => {


    const user = await prisma.user.findUnique({
        where: {
            email
        }
    });


    if (!user) {
        throw new Error("Invalid email or password");
    }


    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );


    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }


    const token = generateToken(user);


    return {
        user,
        token
    };

};



module.exports = {
    registerUser,
    loginUser
};