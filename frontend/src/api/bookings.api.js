import http from "./http";

export async function createBooking(payload) {
  const { data } = await http.post("/bookings", payload); // public
  return data;
}

export async function getBookings(params) {
  const { data } = await http.get("/bookings", { params }); // admin protected
  return data;
}

export async function updateBookingStatus(id, status) {
  const { data } = await http.put(`/bookings/${id}/status`, { status });
  return data;
}

export async function deleteBooking(id) {
  const { data } = await http.delete(`/bookings/${id}`);
  return data;
}
