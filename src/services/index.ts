export const fetchBookingData = async () => {
  try {
    const res = await fetch("../data/booking.json");
    return await res.json();
  } catch (err) {
    console.error("Service Error:", err);
    throw err;
  }
};
