import { useEffect, useState } from "react";
import { getBookingData } from "../../services/dataManager";
import { View, Text } from "react-native";
import { BookingData } from "src/data/type";

function Index() {
  const [booking, setBooking] = useState<BookingData | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const data = await getBookingData();
      console.log("Booking Data:", data);
      setBooking(data);
    };
    loadData();
  }, []);

  if (!booking) return <p>加载中...</p>;

  return (
    <View style={{ padding: 20 }}>
      <View>Booking Info</View>
      <View>
        <Text>Ship Reference:</Text> {booking.shipReference}
      </View>
      <View>
        <Text>Duration:</Text> {booking.duration} mins
      </View>

      <View>Segments</View>
      <View>
        {booking.segments.map((seg) => (
          <View key={seg.id}>
            {seg.originAndDestinationPair.origin.displayName} →
            {seg.originAndDestinationPair.destination.displayName}
          </View>
        ))}
      </View>
    </View>
  );
}

export default Index;
