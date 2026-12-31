# AIT Lux Hotel: фронтенд по шагам

Шаги 1–6 уже сделаны, продолжайте с **шага 7**. Идите сверху вниз: каждый шаг использует файлы из предыдущих. После каждого шага выполняйте `npx tsc -b`. Ошибок быть не должно.

| Обозначение | Значение |
|---|---|
| **Создать** | Файла ещё нет: создайте его по указанному пути |
| **Заменить** | Файл есть: замените всё содержимое |
| **Изменить** | Поменяйте только указанные строки |

## План

| Шаг | Что появится | Статус или проверка в браузере |
|---|---|---|
| 1 | Настройка проекта, прокси `/api` | Готово |
| 2 | Общие функции | Готово |
| 3 | Типы данных | Готово |
| 4 | Запросы к бэкенду | Готово |
| 5 | Компоненты `Button`, `Input`, `Select`, `Spinner`, `Modal` | Готово |
| 6 | Текущий пользователь и токен | Готово, подключается в шаге 7 |
| 7 | Маршруты в `routes.ts`, Header, Footer | Видны меню и подвал |
| 8 | Список номеров и фильтры | `/rooms` |
| 9 | Страница номера и бронирование | `/rooms/1` |
| 10 | Вход, регистрация и профиль | `/login`, `/register`, `/profile` |
| 11 | AI-чат и главная | `/` |
| 12 | Админка | `/admin` |
| 13 | Фото и дизайн из Figma | Внешний вид |
| 14 | Финальная проверка | Весь путь гостя |

---

## Что уже готово (шаги 1–6)

| Файл | Что в нём |
|---|---|
| `vite.config.ts` | Прокси: `/api/rooms` → `http://localhost:3000/rooms` |
| `src/utils/apiClient.ts` | `apiClient` сам добавляет токен к каждому запросу; `getErrorMessage` достаёт текст ошибки |
| `src/utils/tokenStorage.ts` | Чтение, сохранение и удаление токена в `localStorage` |
| `src/utils/formatPrice.ts` | Вид цены, сейчас в долларах. Бэкенд валюту не указывает |
| `src/features/*/*.types.ts` | Типы, которые повторяют DTO бэкенда |
| `src/features/*/*.service.ts` | Одна функция = один маршрут бэкенда. Компоненты не вызывают axios сами |
| `src/components/common/` | Общие компоненты |
| `src/context/` | `CurrentUserProvider` хранит пользователя, `useCurrentUser()` его читает |

### Маршруты бэкенда

| Функция | Маршрут | Кому разрешён |
|---|---|---|
| `register` | `POST /auth/register` | Всем |
| `login` | `POST /auth/login` | Всем |
| `getMe` | `GET /auth/me` | Вошедшим |
| `getRooms`, `getRoomById` | `GET /rooms`, `GET /rooms/:id` | Всем |
| `createRoom`, `setRoomType`, `deleteRoom` | `POST /rooms`, `PUT /rooms/:id/type/:roomType`, `DELETE /rooms/:id` | Админу |
| `updateUser`, `deleteUser` | `PUT /users/:id`, `DELETE /users/:id` | Себе и админу |
| `bookRoom`, `cancelBooking` | `PUT /users/:userId/:roomId`, `PUT /users/cancel/:userId` | Себе и админу |
| `getUsers`, `restoreUser`, `setUserRole` | `GET /users`, `PUT /users/:id/restore`, `PUT /users/:userId/set-role/:role` | Админу |
| `askAi` (шаг 11) | `POST /ai/chatAi` | Всем |

Нет токена или он истёк (срок – 1 день): ответ 401. Не хватает прав: 403.

### Что даёт `useCurrentUser()`

| Поле | Когда использовать |
|---|---|
| `user` | Текущий пользователь или `null` |
| `isLoading` | После F5, пока пользователь загружается по токену |
| `signIn(accessToken)` | После входа и регистрации |
| `signOut()` | При выходе и после удаления профиля |
| `setUser(user)` | Данные изменились: бронь, отмена, редактирование профиля |

### Как создать новый компонент

Порядок всегда один. Образец – ваш `Select` в `src/components/common/Select/`.

| № | Действие | Файл |
|---|---|---|
| 1 | Создать папку с именем компонента | `src/components/common/Select/` |
| 2 | Описать, что компонент получает (props). Если props нет, как у `Spinner`, файл не нужен | `types.ts` |
| 3 | Описать внешний вид | `styles.ts` |
| 4 | Соединить всё в компоненте | `Select.tsx` |
| 5 | Импортировать и использовать | любая страница |

Пример шагов 2–4 (не вставляйте его в проект):

```tsx
// types.ts: everything that changes from place to place becomes a prop
export interface BadgeProps {
  text: string;
  isRed?: boolean;
}

// styles.ts: $ means the prop is only for styles and does not get into HTML
import styled from "@emotion/styled";

export const BadgeComponent = styled.span<{ $isRed: boolean }>`
  color: ${({ $isRed }) => ($isRed ? "red" : "green")};
`;

// Badge.tsx
import { type BadgeProps } from "./types";
import { BadgeComponent } from "./styles";

function Badge({ text, isRed = false }: BadgeProps) {
  return <BadgeComponent $isRed={isRed}>{text}</BadgeComponent>;
}

export default Badge;
```

Шаг 5, использование на странице:

```tsx
<Badge text="Booked" isRed />
```

| Где создавать | Какие компоненты |
|---|---|
| `src/components/common/` | Нужны на разных страницах: `Button`, `Input` |
| `src/components/layout/` | Каркас сайта: `Header`, `Footer` |
| `src/features/<name>/components/` | Относятся к одной теме: `RoomCard`, `AiChat` |
| `src/pages/` | Страницы |

---

## Шаг 7. Каркас и маршруты

**Создать** `routes.ts`. Все адреса сайта хранятся только здесь, в остальных файлах пишем `ROUTES.ROOMS`, а не `"/rooms"`:

**`src/constants/routes.ts`**

```ts
export interface ROUTES_DATA {
  HOME: string;
  ROOMS: string;
  ROOM_DETAILS: string;
  LOGIN: string;
  REGISTER: string;
  PROFILE: string;
  ADMIN: string;
  NOT_FOUND: string;
}

export const ROUTES: ROUTES_DATA = {
  HOME: "/",
  ROOMS: "/rooms",
  ROOM_DETAILS: "/rooms/:id",
  LOGIN: "/login",
  REGISTER: "/register",
  PROFILE: "/profile",
  ADMIN: "/admin",
  NOT_FOUND: "*",
};

// Menu links that every visitor sees: name in the menu -> route
export const NAVIGATION_MENU_ROUTES = {
  Home: ROUTES.HOME,
  Rooms: ROUTES.ROOMS,
};
```

| Что | Как использовать |
|---|---|
| Обычный адрес | `<Link to={ROUTES.ROOMS}>`, `navigate(ROUTES.PROFILE)`, `<Route path={ROUTES.ROOMS} ... />` |
| Адрес с `:id` | `generatePath(ROUTES.ROOM_DETAILS, { id: "5" })` → `/rooms/5` |
| Меню | `Header` выводит `NAVIGATION_MENU_ROUTES` через `map`. `Admin`, `Login` и имя гостя зависят от пользователя, поэтому они в `Header` отдельно |

`NAVIGATION_MENU_ROUTES` здесь объект, а не `enum`: в `tsconfig.app.json` включён `erasableSyntaxOnly`, и с `enum` `tsc` выдаст ошибку.

**Создать** Header, Footer и Layout. На место `<Outlet />` роутер подставляет текущую страницу.

**`src/components/layout/Header/styles.ts`**

```ts
import styled from "@emotion/styled";
import { NavLink } from "react-router";

export const HeaderComponent = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 40px;
  border-bottom: 1px solid var(--border);
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;

export const StyledNavLink = styled(NavLink)`
  color: var(--text);
  text-decoration: none;

  &.active {
    color: var(--accent);
  }
`;
```

**`src/components/layout/Header/Header.tsx`**

```tsx
import { NAVIGATION_MENU_ROUTES, ROUTES } from "../../../constants/routes";
import { useCurrentUser } from "../../../context/useCurrentUser";
import { HeaderComponent, Nav, StyledNavLink } from "./styles";

function Header() {
  const { user } = useCurrentUser();

  return (
    <HeaderComponent>
      <strong>AIT Lux Hotel</strong>
      <Nav>
        {Object.entries(NAVIGATION_MENU_ROUTES).map(([name, path]) => (
          <StyledNavLink key={path} to={path}>
            {name}
          </StyledNavLink>
        ))}
        {user?.userType === "ADMIN" && (
          <StyledNavLink to={ROUTES.ADMIN}>Admin</StyledNavLink>
        )}
        {user ? (
          <StyledNavLink to={ROUTES.PROFILE}>{user.name}</StyledNavLink>
        ) : (
          <StyledNavLink to={ROUTES.LOGIN}>Login</StyledNavLink>
        )}
      </Nav>
    </HeaderComponent>
  );
}

export default Header;
```

**`src/components/layout/Footer/styles.ts`**

```ts
import styled from "@emotion/styled";

export const FooterComponent = styled.footer`
  padding: 24px 40px;
  border-top: 1px solid var(--border);
  text-align: center;
`;
```

**`src/components/layout/Footer/Footer.tsx`**

```tsx
import { FooterComponent } from "./styles";

function Footer() {
  return <FooterComponent>AIT Lux Hotel</FooterComponent>;
}

export default Footer;
```

**`src/components/layout/Layout/styles.ts`**

```ts
import styled from "@emotion/styled";

export const Main = styled.main`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;
```

**`src/components/layout/Layout/Layout.tsx`**

```tsx
import { Outlet } from "react-router";

import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Main } from "./styles";

function Layout() {
  return (
    <>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </>
  );
}

export default Layout;
```

**Заменить** `main.tsx`. Здесь подключаются роутер и `CurrentUserProvider` из шага 6:

**`src/main.tsx`**

```tsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./App";
import CurrentUserProvider from "./context/CurrentUserContext";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <CurrentUserProvider>
      <App />
    </CurrentUserProvider>
  </BrowserRouter>,
);
```

**Заменить** `App.tsx`. Это начальная версия, страницы добавим в следующих шагах:

**`src/App.tsx`**

```tsx
import { Route, Routes } from "react-router";

import { ROUTES } from "./constants/routes";
import GlobalStyles from "./styles/GlobalStyles";
import Layout from "./components/layout/Layout/Layout";

function App() {
  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route element={<Layout />}>
          <Route
            path={ROUTES.HOME}
            element={<h1>Welcome to AIT Lux Hotel</h1>}
          />
          <Route path={ROUTES.NOT_FOUND} element={<h1>Page not found</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
```

**Как добавлять страницу:** адрес в `routes.ts` (для этого проекта все уже есть), импорт вверху `App.tsx` и одна строка `<Route>` перед `ROUTES.NOT_FOUND`. Готовый `App.tsx` есть в шаге 12.

---

## Шаг 8. Список номеров

Путь данных: `RoomList` → `useRooms` → `rooms.service.ts` → `apiClient.ts` → бэкенд.

**Хук.** Хранит данные, загрузку и ошибку:

**`src/features/rooms/hooks/useRooms.ts`**

```ts
import { useEffect, useState } from "react";

import { getErrorMessage } from "../../../utils/apiClient";
import { getRooms } from "../rooms.service";
import { type Room } from "../rooms.types";

export const useRooms = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    getRooms()
      .then((data) => {
        setRooms(data);
        setError("");
      })
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }, [reloadCount]);

  // Changing reloadCount starts useEffect again
  const reload = () => setReloadCount((count) => count + 1);

  return { rooms, isLoading, error, reload };
};
```

**Карточка номера:**

**`src/features/rooms/components/RoomCard/types.ts`**

```ts
import { type Room } from "../../rooms.types";

export interface RoomCardProps {
  room: Room;
}
```

**`src/features/rooms/components/RoomCard/styles.ts`**

```ts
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

export const DetailsLink = styled(Link)`
  color: var(--accent);
`;
```

**`src/features/rooms/components/RoomCard/RoomCard.tsx`**

```tsx
import { generatePath } from "react-router";

import { ROUTES } from "../../../../constants/routes";
import { formatPrice } from "../../../../utils/formatPrice";
import { type RoomCardProps } from "./types";
import { Card, DetailsLink, Status } from "./styles";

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
      <DetailsLink
        to={generatePath(ROUTES.ROOM_DETAILS, { id: String(room.id) })}
      >
        Details
      </DetailsLink>
    </Card>
  );
}

export default RoomCard;
```

**Фильтры.** На бэкенде фильтров нет, поэтому фильтруем уже загруженный список:

**`src/features/rooms/components/RoomFilters/types.ts`**

```ts
import { type RoomType } from "../../rooms.types";

export interface RoomFiltersValue {
  type: RoomType | "";
  maxPrice: string;
  onlyFree: boolean;
}

export interface RoomFiltersProps {
  value: RoomFiltersValue;
  onChange: (value: RoomFiltersValue) => void;
}
```

**`src/features/rooms/components/RoomFilters/styles.ts`**

```ts
import styled from "@emotion/styled";

export const FiltersWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  align-items: end;
  gap: 16px;
`;

export const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 50px;
`;
```

**`src/features/rooms/components/RoomFilters/RoomFilters.tsx`**

```tsx
import Input from "../../../../components/common/Input/Input";
import Select from "../../../../components/common/Select/Select";
import { ROOM_TYPES, type RoomType } from "../../rooms.types";
import { type RoomFiltersProps } from "./types";
import { CheckboxLabel, FiltersWrapper } from "./styles";

const typeOptions = [
  { value: "", label: "All types" },
  ...ROOM_TYPES.map((type) => ({ value: type, label: type })),
];

function RoomFilters({ value, onChange }: RoomFiltersProps) {
  return (
    <FiltersWrapper>
      <Select
        id="filter-type"
        name="type"
        label="Type"
        value={value.type}
        options={typeOptions}
        onChange={(event) =>
          onChange({ ...value, type: event.target.value as RoomType | "" })
        }
      />
      <Input
        id="filter-price"
        name="maxPrice"
        type="number"
        label="Max price"
        placeholder="1500"
        value={value.maxPrice}
        onChange={(event) =>
          onChange({ ...value, maxPrice: event.target.value })
        }
      />
      <CheckboxLabel>
        <input
          type="checkbox"
          checked={value.onlyFree}
          onChange={(event) =>
            onChange({ ...value, onlyFree: event.target.checked })
          }
        />
        Only available
      </CheckboxLabel>
    </FiltersWrapper>
  );
}

export default RoomFilters;
```

**Страница:**

**`src/pages/rooms/RoomList.tsx`**

```tsx
import { useState } from "react";

import Spinner from "../../components/common/Spinner/Spinner";
import RoomCard from "../../features/rooms/components/RoomCard/RoomCard";
import { RoomGrid } from "../../features/rooms/components/RoomCard/styles";
import RoomFilters from "../../features/rooms/components/RoomFilters/RoomFilters";
import { type RoomFiltersValue } from "../../features/rooms/components/RoomFilters/types";
import { useRooms } from "../../features/rooms/hooks/useRooms";

function RoomList() {
  const { rooms, isLoading, error } = useRooms();
  const [filters, setFilters] = useState<RoomFiltersValue>({
    type: "",
    maxPrice: "",
    onlyFree: false,
  });

  const filteredRooms = rooms.filter(
    (room) =>
      (!filters.type || room.type === filters.type) &&
      (!filters.maxPrice || room.pricePerNight <= Number(filters.maxPrice)) &&
      (!filters.onlyFree || !room.isBooked),
  );

  if (isLoading) return <Spinner />;
  if (error) return <p role="alert">{error}</p>;

  return (
    <>
      <h1>Rooms</h1>
      <RoomFilters value={filters} onChange={setFilters} />
      {filteredRooms.length === 0 && <p>No rooms found</p>}
      <RoomGrid>
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </RoomGrid>
    </>
  );
}

export default RoomList;
```

**Изменить** `App.tsx`:

```tsx
import RoomList from "./pages/rooms/RoomList";

<Route path={ROUTES.ROOMS} element={<RoomList />} />
```

**Проверка:** откройте `/rooms`. Если пусто, номеров в базе ещё нет: их создаёт админ в шаге 12.

---

## Шаг 9. Страница номера и бронирование

**`src/features/rooms/hooks/useRoom.ts`**

```ts
import { useEffect, useState } from "react";

import { getErrorMessage } from "../../../utils/apiClient";
import { getRoomById } from "../rooms.service";
import { type Room } from "../rooms.types";

export const useRoom = (id: number) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getRoomById(id)
      .then(setRoom)
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }, [id]);

  return { room, isLoading, error };
};
```

Отмена понадобится в профиле, создаём оба хука сразу:

**`src/features/booking/hooks/useBookRoom.ts`**

```ts
import { useState } from "react";

import { useCurrentUser } from "../../../context/useCurrentUser";
import { getErrorMessage } from "../../../utils/apiClient";
import { bookRoom } from "../booking.service";

export const useBookRoom = () => {
  const { user, setUser } = useCurrentUser();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Returns true if the room was booked
  const book = async (roomId: number): Promise<boolean> => {
    if (!user) return false;

    setIsLoading(true);
    setError("");

    try {
      setUser(await bookRoom(user.id, roomId));
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { book, isLoading, error };
};
```

**`src/features/booking/hooks/useCancelBooking.ts`**

```ts
import { useState } from "react";

import { useCurrentUser } from "../../../context/useCurrentUser";
import { getErrorMessage } from "../../../utils/apiClient";
import { cancelBooking } from "../booking.service";

export const useCancelBooking = () => {
  const { user, setUser } = useCurrentUser();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const cancel = async (): Promise<void> => {
    if (!user) return;

    setIsLoading(true);
    setError("");

    try {
      setUser(await cancelBooking(user.id));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return { cancel, isLoading, error };
};
```

**`src/pages/rooms/RoomDetails.tsx`**

```tsx
import { Link, useNavigate, useParams } from "react-router";

import Button from "../../components/common/Button/Button";
import Spinner from "../../components/common/Spinner/Spinner";
import { ROUTES } from "../../constants/routes";
import { useCurrentUser } from "../../context/useCurrentUser";
import { useBookRoom } from "../../features/booking/hooks/useBookRoom";
import { useRoom } from "../../features/rooms/hooks/useRoom";
import { formatPrice } from "../../utils/formatPrice";

function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useCurrentUser();
  const { room, isLoading, error } = useRoom(Number(id));
  const { book, isLoading: isBooking, error: bookingError } = useBookRoom();

  if (isLoading) return <Spinner />;
  if (error || !room) return <p role="alert">{error}</p>;

  const handleBook = async () => {
    if (await book(room.id)) {
      navigate(ROUTES.PROFILE);
    }
  };

  return (
    <>
      <h1>
        {room.type}, room {room.number}
      </h1>
      <p>Rooms: {room.numberOfRooms}</p>
      <p>{formatPrice(room.pricePerNight)} per night</p>

      {!user && (
        <p>
          <Link to={ROUTES.LOGIN}>Login</Link> to book this room
        </p>
      )}
      {user?.room && <p>You already have a booked room</p>}

      <Button
        name={room.isBooked ? "Booked" : "Book"}
        disabled={!user || !!user.room || room.isBooked || isBooking}
        onClick={handleBook}
      />
      {bookingError && <p role="alert">{bookingError}</p>}
    </>
  );
}

export default RoomDetails;
```

**Изменить** `App.tsx`:

```tsx
import RoomDetails from "./pages/rooms/RoomDetails";

<Route path={ROUTES.ROOM_DETAILS} element={<RoomDetails />} />
```

**Проверка:** на странице любого номера кнопка неактивна и есть ссылка на вход. Это правильно: вы ещё не вошли.

---

## Шаг 10. Вход, регистрация и профиль

`login` и `register` возвращают токен. `signIn` сохраняет его и загружает пользователя, после этого страница сама переходит в профиль.

**Проверка полей.** Правила для имени, пароля и телефона те же, что в `CreateUserDto`:

**`src/features/users/users.validation.ts`**

```ts
import { type CreateUserData } from "./users.types";

// The same rules as in CreateUserDto on the backend
export const validateName = (name: string): string | undefined =>
  /^[A-Za-z\-' ]{2,30}$/.test(name)
    ? undefined
    : "2-30 characters: Latin letters, spaces, dashes and apostrophes";

export const validatePhone = (phone: string): string | undefined =>
  /^\+[1-9]\d{6,14}$/.test(phone)
    ? undefined
    : "Phone must look like +4915112345678";

const validateEmail = (email: string): string | undefined =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : "Email is not valid";

const validatePassword = (password: string): string | undefined =>
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,20}$/.test(password)
    ? undefined
    : "8-20 characters: a capital letter, a small letter and a digit";

export type UserFormErrors = Partial<Record<keyof CreateUserData, string>>;

export const validateUser = (data: CreateUserData): UserFormErrors => ({
  name: validateName(data.name),
  email: validateEmail(data.email),
  password: validatePassword(data.password),
  phone: validatePhone(data.phone),
});
```

**`src/pages/profile/styles.ts`**

```ts
import styled from "@emotion/styled";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 480px;
`;
```

**`src/pages/profile/Login.tsx`**

```tsx
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link, Navigate } from "react-router";

import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import { ROUTES } from "../../constants/routes";
import { useCurrentUser } from "../../context/useCurrentUser";
import { login } from "../../features/auth/auth.service";
import { getErrorMessage } from "../../utils/apiClient";
import { Form } from "./styles";

function Login() {
  const { user, signIn } = useCurrentUser();
  const [values, setValues] = useState({ email: "", password: "" });
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (user) return <Navigate to={ROUTES.PROFILE} replace />;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsLoading(true);
    setServerError("");
    try {
      const { accessToken } = await login(values);
      await signIn(accessToken);
    } catch (error) {
      setServerError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Login</h1>
      <Form onSubmit={handleSubmit} noValidate>
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="john@example.com"
          value={values.email}
          onChange={handleChange}
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
        />
        <Button name="Login" type="submit" disabled={isLoading} />
        {serverError && <p role="alert">{serverError}</p>}
      </Form>
      <p>
        No account yet? <Link to={ROUTES.REGISTER}>Register</Link>
      </p>
    </>
  );
}

export default Login;
```

**`src/pages/profile/Register.tsx`**

```tsx
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link, Navigate } from "react-router";

import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import { ROUTES } from "../../constants/routes";
import { useCurrentUser } from "../../context/useCurrentUser";
import { register } from "../../features/auth/auth.service";
import {
  validateUser,
  type UserFormErrors,
} from "../../features/users/users.validation";
import { getErrorMessage } from "../../utils/apiClient";
import { Form } from "./styles";

function Register() {
  const { user, signIn } = useCurrentUser();
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [errors, setErrors] = useState<UserFormErrors>({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // A registered user goes straight to the profile
  if (user) return <Navigate to={ROUTES.PROFILE} replace />;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors = validateUser(values);
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setIsLoading(true);
    setServerError("");
    try {
      const { accessToken } = await register(values);
      await signIn(accessToken);
    } catch (error) {
      setServerError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Register</h1>
      <Form onSubmit={handleSubmit} noValidate>
        <Input
          id="name"
          name="name"
          label="Name"
          asterisk="*"
          placeholder="John Smith"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          asterisk="*"
          placeholder="john@example.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          asterisk="*"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input
          id="phone"
          name="phone"
          type="tel"
          label="Phone"
          asterisk="*"
          placeholder="+4915112345678"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <Button name="Register" type="submit" disabled={isLoading} />
        {serverError && <p role="alert">{serverError}</p>}
      </Form>
      <p>
        Already have an account? <Link to={ROUTES.LOGIN}>Login</Link>
      </p>
    </>
  );
}

export default Register;
```

При обновлении профиля бэкенд проверяет телефон строже (`@IsPhoneNumber`): номер должен быть реально возможным. Если он не подойдёт, под формой появится ошибка сервера.

**`src/pages/profile/EditProfileForm.tsx`**

```tsx
import { useState, type SubmitEvent } from "react";

import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import { useCurrentUser } from "../../context/useCurrentUser";
import { updateUser } from "../../features/users/users.service";
import { type User } from "../../features/users/users.types";
import {
  validateName,
  validatePhone,
} from "../../features/users/users.validation";
import { getErrorMessage } from "../../utils/apiClient";
import { Form } from "./styles";

function EditProfileForm({ user }: { user: User }) {
  const { setUser } = useCurrentUser();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [message, setMessage] = useState("");

  const nameError = validateName(name);
  const phoneError = validatePhone(phone);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      // The backend expects newName and newPhone, not name and phone
      setUser(await updateUser(user.id, { newName: name, newPhone: phone }));
      setMessage("Saved");
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <Input
        id="newName"
        name="newName"
        label="Name"
        placeholder="John Smith"
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={nameError}
      />
      <Input
        id="newPhone"
        name="newPhone"
        type="tel"
        label="Phone"
        placeholder="+4915112345678"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        error={phoneError}
      />
      <Button
        name="Save"
        type="submit"
        disabled={!!nameError || !!phoneError}
      />
      {message && <p role="status">{message}</p>}
    </Form>
  );
}

export default EditProfileForm;
```

**`src/pages/profile/Profile.tsx`**

```tsx
import { useState } from "react";
import { Link, Navigate } from "react-router";

import Button from "../../components/common/Button/Button";
import Modal from "../../components/common/Modal/Modal";
import Spinner from "../../components/common/Spinner/Spinner";
import { ROUTES } from "../../constants/routes";
import { useCurrentUser } from "../../context/useCurrentUser";
import { useCancelBooking } from "../../features/booking/hooks/useCancelBooking";
import { deleteUser } from "../../features/users/users.service";
import { getErrorMessage } from "../../utils/apiClient";
import { formatPrice } from "../../utils/formatPrice";
import EditProfileForm from "./EditProfileForm";

function Profile() {
  const { user, isLoading, signOut } = useCurrentUser();
  const { cancel, isLoading: isCancelling, error } = useCancelBooking();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  if (isLoading) return <Spinner />;
  if (!user) return <Navigate to={ROUTES.LOGIN} replace />;

  const handleDelete = async () => {
    try {
      await deleteUser(user.id);
      signOut();
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    }
  };

  return (
    <>
      <h1>{user.name}</h1>
      <p>{user.email}</p>

      <h2>My booking</h2>
      {user.room ? (
        <>
          <p>
            {user.room.type}, room {user.room.number},{" "}
            {formatPrice(user.room.pricePerNight)} per night
          </p>
          <Button
            name="Cancel booking"
            isRed
            disabled={isCancelling}
            onClick={cancel}
          />
        </>
      ) : (
        <p>
          No booking yet. <Link to={ROUTES.ROOMS}>Choose a room</Link>
        </p>
      )}
      {error && <p role="alert">{error}</p>}

      <h2>Edit profile</h2>
      <EditProfileForm user={user} />

      <Button name="Logout" onClick={signOut} />
      <Button
        name="Delete profile"
        isRed
        onClick={() => setIsModalOpen(true)}
      />
      {isModalOpen && (
        <Modal title="Delete profile?" onClose={() => setIsModalOpen(false)}>
          <p>Your booking will be cancelled too.</p>
          {deleteError && <p role="alert">{deleteError}</p>}
          <Button name="Delete" isRed onClick={handleDelete} />
        </Modal>
      )}
    </>
  );
}

export default Profile;
```

**Изменить** `App.tsx`:

```tsx
import Login from "./pages/profile/Login";
import Register from "./pages/profile/Register";
import Profile from "./pages/profile/Profile";

<Route path={ROUTES.LOGIN} element={<Login />} />
<Route path={ROUTES.REGISTER} element={<Register />} />
<Route path={ROUTES.PROFILE} element={<Profile />} />
```

**Проверка:** регистрация → F5 (вы остались в профиле) → `Logout` → вход с тем же email. Если номера уже есть, проверьте бронь и отмену.

---

## Шаг 11. AI-чат и главная

Для чата на бэкенде нужны `GEMINI_API_KEY` и `GEMINI_MODEL` в `.env`.

**`src/features/ai/ai.service.ts`**

```ts
import { apiClient } from "../../utils/apiClient";

export const askAi = async (message: string): Promise<string> => {
  const response = await apiClient.post<string>(
    "/ai/chatAi",
    { message },
    { responseType: "text" }, // the backend answers with plain text, not JSON
  );
  return response.data;
};
```

**`src/features/ai/components/AiChat/styles.ts`**

```ts
import styled from "@emotion/styled";

export const ChatForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Answer = styled.p`
  padding: 16px;
  border-radius: 8px;
  background-color: var(--accent-bg);
  white-space: pre-wrap;
`;
```

**`src/features/ai/components/AiChat/AiChat.tsx`**

```tsx
import { useState, type SubmitEvent } from "react";

import Button from "../../../../components/common/Button/Button";
import Input from "../../../../components/common/Input/Input";
import { getErrorMessage } from "../../../../utils/apiClient";
import { askAi } from "../../ai.service";
import { Answer, ChatForm } from "./styles";

function AiChat() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsLoading(true);
    setError("");
    try {
      setAnswer(await askAi(message.trim()));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatForm onSubmit={handleSubmit}>
      <Input
        id="ai-message"
        name="message"
        label="Ask our AI assistant"
        placeholder="What can I see in the city?"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <Button
        name={isLoading ? "Thinking..." : "Ask"}
        type="submit"
        disabled={isLoading || !message.trim()}
      />
      {error && <p role="alert">{error}</p>}
      {answer && <Answer>{answer}</Answer>}
    </ChatForm>
  );
}

export default AiChat;
```

**`src/pages/home/Home.tsx`**

```tsx
import { Link } from "react-router";

import Spinner from "../../components/common/Spinner/Spinner";
import { ROUTES } from "../../constants/routes";
import AiChat from "../../features/ai/components/AiChat/AiChat";
import RoomCard from "../../features/rooms/components/RoomCard/RoomCard";
import { RoomGrid } from "../../features/rooms/components/RoomCard/styles";
import { useRooms } from "../../features/rooms/hooks/useRooms";

function Home() {
  const { rooms, isLoading, error } = useRooms();
  const freeRooms = rooms.filter((room) => !room.isBooked).slice(0, 3);

  return (
    <>
      <h1>Welcome to AIT Lux Hotel</h1>

      <h2>Available rooms</h2>
      {isLoading && <Spinner />}
      {error && <p role="alert">{error}</p>}
      <RoomGrid>
        {freeRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </RoomGrid>
      <Link to={ROUTES.ROOMS}>All rooms</Link>

      <AiChat />
    </>
  );
}

export default Home;
```

**Изменить** `App.tsx`: добавить импорт и заменить старую строку с `ROUTES.HOME`:

```tsx
import Home from "./pages/home/Home";

<Route path={ROUTES.HOME} element={<Home />} />
```

---

## Шаг 12. Админка

Права проверяет бэкенд (`AdminGuard`). Фронтенд только скрывает страницу и ссылку от остальных.

**Первый админ.** Через API создать его нельзя. Зарегистрируйтесь, один раз выполните запрос в базе и нажмите F5:

```sql
UPDATE "user" SET user_type = 'ADMIN' WHERE email = 'your@email.com';
```

| Особенность бэкенда | Что это значит здесь |
|---|---|
| `GET /users` возвращает только активных | Для восстановления `id` удалённого пользователя вводится вручную |
| При смене типа номера цена не проверяется | После смены типа цена может быть ниже минимальной |
| Админ может снять роль с самого себя | На странице кнопки роли в своей строке неактивны |

Минимальные цены те же, что в `RoomPriceValidation`:

**`src/features/rooms/rooms.validation.ts`**

```ts
import { type CreateRoomData, type RoomType } from "./rooms.types";

// The same rules as in RoomPriceValidation on the backend
const MIN_PRICE: Record<RoomType, { small: number; large: number }> = {
  STANDARD: { small: 500, large: 900 },
  PREMIUM: { small: 1000, large: 1400 },
  LUX: { small: 1500, large: 2000 },
};

export const validateRoom = (data: CreateRoomData): string => {
  if (!Number.isInteger(data.number) || data.number < 1) {
    return "Room number must be a positive integer";
  }
  if (!Number.isInteger(data.numberOfRooms) || data.numberOfRooms < 1) {
    return "Number of rooms must be a positive integer";
  }

  const { small, large } = MIN_PRICE[data.type];
  const minPrice = data.numberOfRooms >= 3 ? large : small;

  if (data.pricePerNight < minPrice || data.pricePerNight > 99999.99) {
    return `Price must be from ${minPrice} to 99999.99`;
  }

  return "";
};
```

**`src/features/users/hooks/useUsers.ts`**

```ts
import { useEffect, useState } from "react";

import { getErrorMessage } from "../../../utils/apiClient";
import { getUsers } from "../users.service";
import { type User } from "../users.types";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    getUsers()
      .then((data) => {
        setUsers(data);
        setError("");
      })
      .catch((err: unknown) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }, [reloadCount]);

  const reload = () => setReloadCount((count) => count + 1);

  return { users, isLoading, error, reload };
};
```

**`src/pages/admin/styles.ts`**

```ts
import styled from "@emotion/styled";

export const AdminForm = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  align-items: end;
  gap: 16px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
`;
```

**`src/pages/admin/AdminRooms.tsx`**

```tsx
import { useState, type SubmitEvent } from "react";

import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import Select from "../../components/common/Select/Select";
import Spinner from "../../components/common/Spinner/Spinner";
import { useRooms } from "../../features/rooms/hooks/useRooms";
import {
  createRoom,
  deleteRoom,
  setRoomType,
} from "../../features/rooms/rooms.service";
import { ROOM_TYPES, type RoomType } from "../../features/rooms/rooms.types";
import { validateRoom } from "../../features/rooms/rooms.validation";
import { getErrorMessage } from "../../utils/apiClient";
import { formatPrice } from "../../utils/formatPrice";
import { AdminForm, Row } from "./styles";

const typeOptions = ROOM_TYPES.map((type) => ({ value: type, label: type }));

function AdminRooms() {
  const { rooms, isLoading, error, reload } = useRooms();
  const [number, setNumber] = useState("");
  const [numberOfRooms, setNumberOfRooms] = useState("");
  const [type, setType] = useState<RoomType>("STANDARD");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  // Runs a request, shows its result and loads the list again
  const run = async (request: () => Promise<unknown>, success: string) => {
    try {
      await request();
      setMessage(success);
      reload();
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Input values are strings, the backend expects numbers
    const data = {
      number: Number(number),
      numberOfRooms: Number(numberOfRooms),
      type,
      pricePerNight: Number(price),
    };
    const validationError = validateRoom(data);

    if (validationError) {
      setMessage(validationError);
      return;
    }

    run(() => createRoom(data), "Room created");
  };

  return (
    <section>
      <h2>Rooms</h2>
      <AdminForm onSubmit={handleSubmit} noValidate>
        <Input
          id="room-number"
          name="number"
          type="number"
          label="Room number"
          placeholder="101"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
        />
        <Input
          id="room-count"
          name="numberOfRooms"
          type="number"
          label="Number of rooms"
          placeholder="2"
          value={numberOfRooms}
          onChange={(event) => setNumberOfRooms(event.target.value)}
        />
        <Select
          id="room-type"
          name="type"
          label="Type"
          value={type}
          options={typeOptions}
          onChange={(event) => setType(event.target.value as RoomType)}
        />
        <Input
          id="room-price"
          name="pricePerNight"
          type="number"
          label="Price per night"
          placeholder="500"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />
        <Button name="Create room" type="submit" />
      </AdminForm>

      {message && <p role="status">{message}</p>}
      {isLoading && <Spinner />}
      {error && <p role="alert">{error}</p>}

      {rooms.map((room) => (
        <Row key={room.id}>
          <span>
            Room {room.number}, {formatPrice(room.pricePerNight)}
          </span>
          <Select
            id={`type-${room.id}`}
            name="type"
            label="Type"
            value={room.type}
            options={typeOptions}
            onChange={(event) =>
              run(
                () => setRoomType(room.id, event.target.value as RoomType),
                "Type changed",
              )
            }
          />
          <Button
            name={room.isBooked ? "Booked" : "Delete"}
            isRed
            disabled={room.isBooked}
            onClick={() => run(() => deleteRoom(room.id), "Room deleted")}
          />
        </Row>
      ))}
    </section>
  );
}

export default AdminRooms;
```

**`src/pages/admin/AdminUsers.tsx`**

```tsx
import { useState } from "react";

import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import Spinner from "../../components/common/Spinner/Spinner";
import { useCurrentUser } from "../../context/useCurrentUser";
import { useUsers } from "../../features/users/hooks/useUsers";
import { restoreUser, setUserRole } from "../../features/users/users.service";
import { USER_ROLES } from "../../features/users/users.types";
import { getErrorMessage } from "../../utils/apiClient";
import { Row } from "./styles";

function AdminUsers() {
  const { user: currentUser } = useCurrentUser();
  const { users, isLoading, error, reload } = useUsers();
  const [restoreId, setRestoreId] = useState("");
  const [message, setMessage] = useState("");

  const run = async (request: () => Promise<unknown>, success: string) => {
    try {
      await request();
      setMessage(success);
      reload();
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  };

  return (
    <section>
      <h2>Users</h2>
      <Row>
        <Input
          id="restore-id"
          name="restoreId"
          type="number"
          label="Deleted user id"
          placeholder="1"
          value={restoreId}
          onChange={(event) => setRestoreId(event.target.value)}
        />
        <Button
          name="Restore"
          disabled={!restoreId}
          onClick={() =>
            run(() => restoreUser(Number(restoreId)), "User restored")
          }
        />
      </Row>

      {message && <p role="status">{message}</p>}
      {isLoading && <Spinner />}
      {error && <p role="alert">{error}</p>}

      {users.map((user) => (
        <Row key={user.id}>
          <span>
            #{user.id} {user.name}, {user.email}, {user.userType}
          </span>
          <span>{user.room ? `Room ${user.room.number}` : "No booking"}</span>
          {USER_ROLES.map((role) => (
            <Button
              key={role}
              name={`Set ${role}`}
              disabled={user.userType === role || user.id === currentUser?.id}
              onClick={() =>
                run(
                  () => setUserRole(user.id, role),
                  `${user.name} is now ${role}`,
                )
              }
            />
          ))}
        </Row>
      ))}
    </section>
  );
}

export default AdminUsers;
```

**`src/pages/admin/Admin.tsx`**

```tsx
import { Navigate } from "react-router";

import Spinner from "../../components/common/Spinner/Spinner";
import { ROUTES } from "../../constants/routes";
import { useCurrentUser } from "../../context/useCurrentUser";
import AdminRooms from "./AdminRooms";
import AdminUsers from "./AdminUsers";

function Admin() {
  const { user, isLoading } = useCurrentUser();

  if (isLoading) return <Spinner />;
  if (user?.userType !== "ADMIN") return <Navigate to={ROUTES.HOME} replace />;

  return (
    <>
      <h1>Admin</h1>
      <AdminRooms />
      <AdminUsers />
    </>
  );
}

export default Admin;
```

**Заменить** `App.tsx` на готовую версию:

**`src/App.tsx`**

```tsx
import { Route, Routes } from "react-router";

import { ROUTES } from "./constants/routes";
import GlobalStyles from "./styles/GlobalStyles";
import Layout from "./components/layout/Layout/Layout";
import Home from "./pages/home/Home";
import RoomList from "./pages/rooms/RoomList";
import RoomDetails from "./pages/rooms/RoomDetails";
import Login from "./pages/profile/Login";
import Register from "./pages/profile/Register";
import Profile from "./pages/profile/Profile";
import Admin from "./pages/admin/Admin";

function App() {
  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route element={<Layout />}>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.ROOMS} element={<RoomList />} />
          <Route path={ROUTES.ROOM_DETAILS} element={<RoomDetails />} />
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />
          <Route path={ROUTES.PROFILE} element={<Profile />} />
          <Route path={ROUTES.ADMIN} element={<Admin />} />
          <Route path={ROUTES.NOT_FOUND} element={<h1>Page not found</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
```

---

## Шаг 13. Фото и дизайн из Figma

Бэкенд не хранит фото, поэтому выбираем картинку по типу номера.

**1.** Экспортируйте из Figma три фото в `src/assets/images`: `standard.jpg`, `premium.jpg`, `lux.jpg`.

**2. Создать:**

**`src/features/rooms/roomImages.ts`**

```ts
import lux from "../../assets/images/lux.jpg";
import premium from "../../assets/images/premium.jpg";
import standard from "../../assets/images/standard.jpg";
import { type RoomType } from "./rooms.types";

export const roomImages: Record<RoomType, string> = {
  STANDARD: standard,
  PREMIUM: premium,
  LUX: lux,
};
```

**3. Добавить** в конец `src/features/rooms/components/RoomCard/styles.ts`:

```ts
export const RoomImage = styled.img`
  width: 100%;
  height: 180px;
  border-radius: 8px;
  object-fit: cover;
`;
```

**4. Изменить** `RoomCard.tsx`: добавить импорты и картинку первой строкой внутри `<Card>`:

```tsx
import { roomImages } from "../../roomImages";
import { Card, DetailsLink, RoomImage, Status } from "./styles";

<RoomImage src={roomImages[room.type]} alt={`${room.type} room`} />
```

**5. Перенести дизайн:**

| Из Figma | Куда |
|---|---|
| Основной цвет | `--accent`, `--accent-bg` в `GlobalStyles.tsx` |
| Цвет текста и рамок | `--text`, `--text-h`, `--border` в `GlobalStyles.tsx` |
| Шрифты | `--sans`, `--heading` в `GlobalStyles.tsx` |
| Цвет и высота кнопок | `components/common/Button/styles.ts` (сейчас синий цвет задан прямо там) |
| Меню и подвал | `styles.ts` в `Header` и `Footer` |
| Секции главной | Новые компоненты в `src/pages/home/`, создавать по таблице «Как создать новый компонент» |

Даты заезда, оплату и отзывы из макета не переносите: на бэкенде их нет.

---

## Шаг 14. Финальная проверка

```bash
npm run lint
npm run build
```

Действия 1–9 выполняйте как обычный гость, 10–12 – как админ.

| № | Действие | Результат |
|---|---|---|
| 1 | Отправить пустую форму регистрации | Ошибки под полями |
| 2 | Зарегистрироваться | Открылся профиль, ссылки Admin в меню нет |
| 3 | Нажать F5 | Пользователь остался |
| 4 | Нажать `Logout`, войти с неверным паролем | Ошибка `Invalid email or password` |
| 5 | Войти с верным паролем | Открылся профиль |
| 6 | Открыть `/admin` | Открылась главная |
| 7 | Забронировать номер | Номер виден в профиле, у других номеров кнопка неактивна |
| 8 | Отменить бронь | Номер снова `Available` |
| 9 | Удалить профиль | Открылся вход; войти с этими данными нельзя |
| 10 | Создать LUX за 100 в `/admin` | Ошибка о минимальной цене |
| 11 | Создать LUX за 1500, сменить тип, удалить | Список обновляется после каждого действия |
| 12 | Восстановить удалённого гостя по `id` | Гость снова в списке |
| 13 | Открыть сайт на ширине телефона | Ничего не выходит за край экрана |
