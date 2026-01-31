import http from "./http";

export async function getServices() {
  const { data } = await http.get("/services");
  return data;
}

export async function createService(payload) {
  const { data } = await http.post("/services", payload); // admin protected
  return data;
}
