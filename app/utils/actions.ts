"use server";
import { readFile, writeFile } from "fs/promises";
import { revalidatePath } from "next/cache";
// import { redirect } from "next/navigation";

type User = {
  id: string;
  firstName: string;
  lastName: string;
};

export const createUser = async (prevState: unknown, formData: FormData) => {
  console.log(prevState);
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const newUser: User = { firstName, lastName, id: Date.now().toString() };

  //   redirect("/actions");
  try {
    await saveUser(newUser);
    revalidatePath("/actions");
    return "user created successfully";
  } catch (error) {
    console.error({ error });
    return "failed to create user";
  }
};

export const fetchUsers = async (): Promise<User[]> => {
  const result = await readFile("users.json", { encoding: "utf8" });
  const users = result ? JSON.parse(result) : [];
  return users;
};

export const saveUser = async (user: User) => {
  const users = await fetchUsers();
  users.push(user);
  await writeFile("users.json", JSON.stringify(users));
};

export const deleteUser = async (formdata: FormData) => {
  const id = formdata.get("id") as string;
  const users = await fetchUsers();
  const filteredUsers = users.filter((user) => user.id !== id);
  await writeFile("users.json", JSON.stringify(filteredUsers));
  revalidatePath("/actions");
};
