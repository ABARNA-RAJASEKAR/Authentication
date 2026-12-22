import api from "@/services/api";

export async function login(
  email: string,
  password: string,
  remember: boolean
) {
  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { user, token } = response.data;

    if (!user || !token) {
      throw new Error("Invalid login response from server");
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return user;

  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Login failed"
    );
  }
}
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};