# Building Navigation with Expo Router

Ghi chú tổng hợp các khái niệm cốt lõi khi xây dựng điều hướng (navigation) bằng **Expo Router** trong project Recurrly.

---

## 1. File-Based Routing (Định tuyến theo file)
> *Files automatically become routes*

Mỗi file màn hình nằm trong thư mục `src/app/` sẽ tự động trở thành một route (đường dẫn) mà không cần khai báo thủ công.

- Ví dụ: `src/app/onboarding.tsx` → route `/onboarding`
- File `index.tsx` đại diện cho route mặc định `/` của thư mục chứa nó.

---

## 2. Route Groups (Nhóm route)
> *Organize screens without affecting URLs*

Dùng thư mục có dấu ngoặc đơn `(tên-nhóm)` để gom nhóm các màn hình liên quan mà **không làm thay đổi URL**.

- Ví dụ:
  ```text
  src/app/(auth)/
  ├── _layout.tsx
  ├── sign-in.tsx   → /sign-in
  └── sign-up.tsx   → /sign-up
  ```
- Tên `(auth)` chỉ dùng để tổ chức thư mục và chia sẻ layout riêng, không xuất hiện trong đường dẫn URL (vẫn có thể điều hướng tới `/sign-in` hoặc `/(auth)/sign-in`).

---

## 3. Stack Navigator (`_layout.tsx`)
> *Screens share a common layout*

File `_layout.tsx` định nghĩa layout và bộ điều hướng chung (như `<Stack />`) cho tất cả các màn hình nằm trong cùng thư mục.

- Ví dụ: `src/app/(auth)/_layout.tsx` bọc chung cho cả `Sign In` và `Sign Up` (ví dụ cùng tắt header bằng `screenOptions={{ headerShown: false }}`).
- `src/app/_layout.tsx` là Root Layout của toàn bộ ứng dụng.

---

## 4. Bottom Tabs (`(tabs)`)
> *Main screens live inside tab navigation*

Các màn hình chính của ứng dụng được đặt bên trong nhóm `src/app/(tabs)/` và quản lý bởi thanh điều hướng đáy (Bottom Tab Navigator).

- Các tab chính trong project:
  - **Home** → `src/app/(tabs)/index.tsx`
  - **Subscriptions** → `src/app/(tabs)/subscriptions/index.tsx`
  - **Insights** → `src/app/(tabs)/insights.tsx`
  - **Settings** → `src/app/(tabs)/settings.tsx`

---

## 5. Navigation Links (`expo-router` `Link`)
> *Navigate between screens declaratively*

Sử dụng component `<Link>` từ `expo-router` để điều hướng giữa các màn hình theo cách khai báo (declarative).

```tsx
import { Link } from "expo-router";

// Điều hướng cơ bản
<Link href="/onboarding">Go to Onboarding</Link>

// Điều hướng tới Dynamic Route ([id].tsx) — khuyến khích dùng object để chuẩn TypeScript
<Link
  href={{
    pathname: "/subscriptions/[id]",
    params: { id: "claude" },
  }}
>
  Claude Max Subscription
</Link>
```

---

## Tóm tắt nhanh cấu trúc `src/app/` hiện tại

```text
src/app/
├── _layout.tsx                  # Root layout
├── onboarding.tsx               # /onboarding
├── (auth)/
│   ├── _layout.tsx              # Stack layout cho nhóm auth
│   ├── sign-in.tsx              # /sign-in
│   └── sign-up.tsx              # /sign-up
└── (tabs)/
    ├── index.tsx                # Home tab (/)
    ├── insights.tsx             # Insights tab (/insights)
    ├── settings.tsx             # Settings tab (/settings)
    └── subscriptions/
        ├── index.tsx            # Danh sách subscriptions (/subscriptions)
        └── [id].tsx             # Chi tiết subscription (/subscriptions/:id)
```
