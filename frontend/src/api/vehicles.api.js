import http from "./http";

export async function getVehicles() {
  const { data } = await http.get("/vehicles");
  return data;
}
