import http from "./http";

export async function customerRegister(payload) {
  const { data } = await http.post("/customers/register", payload);
  return data;
}

export async function customerLogin(payload) {
  const { data } = await http.post("/customers/login", payload);
  return data;
}
