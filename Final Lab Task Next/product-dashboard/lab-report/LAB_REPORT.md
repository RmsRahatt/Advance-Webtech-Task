# Product Inventory | Practical Next.js

**Rahat** · Student ID **23-55028-3**  
Advanced Web Technology · Labs 01–04

This report covers the questions and observations in the *Practical Next.js* lab sheet. The dashboard uses Next.js on port `3000` and a NestJS API on port `4000`. PostgreSQL stores the products.

## Lab 01 · Components and routing

The first version used six sample products. The home page calculated the number of products, the number of active products and the total stock. Each `ProductCard` received one product and linked to its details at `/products/[id]`. In Lab 02, the API replaced the sample array.

## Lab 02 · API defaults and validation

### What happens if stock and active status are omitted?

*Page 5 · Task 4(e)*

When a create request omits both fields, the product starts with **0 units in stock** and **active status**. The entity sets `stock` to `0` and `isActive` to `true`. The fields are independent. For example, the Samsung Galaxy S24 response showed zero units and an active listing.

To check the defaults directly in Postman, send `POST /products` without either key. A checked Active box in the dashboard sends an explicit `true`, so that checkbox alone does not test the default.

### Which DTO rule explains each validation message?

*Page 5 · Task 4(g)*

The API returns HTTP `400` when the request fails validation. The following messages correspond to the rules in `CreateProductDto`.

| Input | Validation rule | Expected message |
| --- | --- | --- |
| Empty name (`""`) | `@IsNotEmpty()` | `name should not be empty` |
| Negative price (`-1`) | `@IsPositive()` | `price must be a positive number` |
| Zero price (`0`) | `@IsPositive()` | `price must be a positive number` |
| Negative stock (`-5`) | `@Min(0)` | `stock must not be less than 0` |

A price must be greater than zero. Stock may equal zero, but it must also be an integer because the DTO uses `@IsInt()`. The form displays the API messages and marks invalid fields in red.

**Backend references** · `src/products/entities/products.entity.ts` and `src/products/dto/create-product.dto.ts`

## Lab 03 · Responsive layout and themes

*Page 7 · Task 4(e) and page 8 · Task 7(c)*

| Viewport width | Product grid | Navigation |
| --- | --- | --- |
| 375 px | 1 column | Menu button |
| 768 px | 2 columns | Visible links |
| 1280 px | 3 columns | Visible links |

The theme button changes the page colors and saves the selection in `localStorage`. The selected theme remained after a refresh. The button names the mode it will switch to.

The four screenshots below show the Lab 03 Products page in a local test build with a mock API. They illustrate the layout and theme changes before the Rendering link was added in Lab 04.

### Mobile · 375 × 812 px

| Light mode | Dark mode |
| :---: | :---: |
| ![Mobile light mode with a single product column](screenshots/mobile-light.png) | ![Mobile dark mode with the same single product column](screenshots/mobile-dark.png) |

### Desktop · 1280 × 920 px

**Light mode**

![Three product columns and the expanded navigation bar in light mode](screenshots/desktop-light.png)

**Dark mode**

![Three product columns and the expanded navigation bar in dark mode](screenshots/desktop-dark.png)

## Lab 04 · CSR, SSR and SSG

*Page 9 · Tasks 1–4*

The NestJS API was running before the production build. The frontend ran with `npm run build` followed by `npm run start`. All three pages used the same product endpoint, `GET http://localhost:4000/products`.

### 2(c) · Did View Source contain a product name?

No. Searching the source of `/rendering/csr` for **Wireless Mouse** returned **0/0** matches. The rendered page later showed all eight products, including Wireless Mouse. The initial HTML contained the loading state. JavaScript added the names after the browser received the API response.

### 2(d) · Who sent the request to /products?

The **browser** sent the request. The Network panel showed `products` as an `xhr` request with status `304 Not Modified`. The browser checked with the server and reused its cached response. Axios issued the request from `useEffect`.

### 2(e) · What appears first on a slow connection or to a search engine?

With network throttling enabled, the page showed **Loading...** before the list appeared. A crawler reading only the initial HTML sees the loading state. A crawler that executes JavaScript can see the names after the request completes.

### Production routes and refresh observations

*Tasks 3 and 4(b) · Next.js 16.5.3*

| Route | Build symbol | Observation |
| --- | :---: | --- |
| `/rendering` | ○ | The page linked to all three examples. |
| `/rendering/csr` | ○ | The browser loaded the names and recorded the response time. |
| `/rendering/ssr` | ƒ | The server time changed on a later refresh. |
| `/rendering/ssg` | ○ | The build time stayed the same across refreshes. |

**○** means Next.js prerendered the route as static content. **ƒ** means the server rendered it on demand.

CSR and SSG both displayed **○**, but they obtained their product lists at different times. CSR prerendered the initial loading state and requested products in the browser. SSG included the product names at build time. In this implementation, a new build updates the SSG list.
