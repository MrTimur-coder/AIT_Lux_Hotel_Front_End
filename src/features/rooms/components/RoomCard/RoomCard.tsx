import { generatePath } from "react-router";

import { ROUTES } from "../../../../constants/routes";
import { formatPrice } from "../../../../utils/formatPrice";
import { type RoomCardProps } from "./types";
import { Card, DetailIsLink, Status } from "./styles";

function RoomCard({ room }: RoomCardProps) {
  return (
    <Card>
      <h3>
        {room.type}, room {room.number}
      </h3>
      <p>Rooms: {room.numberOfRooms}</p>
      <p>{formatPrice(room.pricePerNight)} per night</p>
      <Status $isBooked={room.isBooked}>
        {room.isBooked ? "Booked" : "Available"}
      </Status>
      <DetailIsLink
        to={generatePath(ROUTES.ROOM_DETAILS, { id: String(room.id) })}
      >
        Details
      </DetailIsLink>
    </Card>
  );
}

export default RoomCard;
