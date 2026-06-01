import { IUser, userModel } from "../Model/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
// interface RegisterParams{
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
// }

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: IUser) => {
  const finduser = await userModel.findOne({ email });
  if (finduser) {
    return "user already exists!";
  }
  const hashedpass = await bcrypt.hash(password, 10);
  const newUser = new userModel({
    firstName,
    lastName,
    email,
    password: hashedpass,
  });
  await newUser.save();
  return generateJWT({ firstName, lastName, email });
};

interface loginParams {
  email: string;
  password: string;
}

export const login = async ({ email, password }: loginParams) => {
  const finduser = await userModel.findOne({ email });
  if (!finduser) {
    return "Incorrect email or password";
  }
  const passwordMatch = await bcrypt.compare(password, finduser.password);
  if (passwordMatch) {
    return generateJWT({
      firstName: finduser.firstName,
      lastName: finduser.lastName,
      email: finduser.email,
    });
  }
  return "incorrect email or password";
};

const generateJWT = (data: any) => {
  return jwt.sign(data, process.env.JWT_SECRET || "" );
};
