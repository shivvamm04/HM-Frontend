import { useEffect, useState } from "react";
import api from "../api/axios";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roomNumber, setRoomNumber] = useState("");

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await api.get("/rooms");
      setRooms(res.data.data);

      console.log("Fetched rooms:", res.data);

    } catch (err) {
      console.error(err);
      setError("Failed to load rooms");
    } finally {

      setLoading(false);
      console.log("Loading state set to false");
    }
  };

  const fetchSingleRoom = async () => {
    try {
      const res = await api.get(`/rooms/${roomNumber}`);
      setRooms([res.data.data]);

      console.log("Fetched single room detils:", res.data);

    } catch (err) {
      console.error(err);
      setError("Failed to load single room");
    } finally {

      setLoading(false);
      console.log("Loading state set to false");
    }
  };

  if (loading) return <h3>Loading rooms...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <h2>Rooms</h2>
      <h6> specific Room detials</h6>
      <input type="number" onChange={(e) => setRoomNumber(e.target.value)} />
      <button onClick={fetchSingleRoom}>Search</button>

      {rooms.length === 0 ? (
        <p>No rooms available</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Room No</th>
              <th>Type</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id}>
                <td>{room.roomNumber}</td>
                <td>{room.type}</td>
                <td>{room.price}</td>
                <td>{room.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Rooms;
