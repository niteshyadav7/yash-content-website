import bcrypt from "bcryptjs";

// Hash password
export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Compare password
export const comparePassword = async (plain, hashed) => {
  return bcrypt.compare(plain, hashed);
};
