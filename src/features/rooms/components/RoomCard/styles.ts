import styled from "@emotion/styled";

import { Link } from "react-router";

export const RoomGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
`;

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow);
`;

export const Status = styled.span<{ $isBooked: boolean }>`
  color: ${({ $isBooked }) => ($isBooked ? "var(--delete-btn)" : "green")};
`;

export const DetailIsLink = styled(Link)`
color: var(--accent);
`;