# HUNGER - Food Delivery Website 🍔

## Render pe Deploy kaise karein

### Step 1: Render pe New Web Service banao
1. [render.com](https://render.com) pe login karo
2. **New +** → **Web Service**
3. GitHub repo **Hungerr** connect karo

### Step 2: Settings fill karo
| Field | Value |
|-------|-------|
| **Name** | hunger-food-delivery |
| **Root Directory** | `Chulha Chawki-Ecommerce Food Delivery Web/Chulha Chawki-Ecommerce Food Delivery Web` |
| **Environment** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

### Step 3: Environment Variables
| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `RENDER` | `true` |
| `JWT_SECRET` | koi bhi random string (e.g. `hunger@secret#2024`) |

### Step 4: Deploy!
- **Create Web Service** click karo
- 2-3 min mein deploy ho jaayega
- URL milega jaise: `https://hunger-food-delivery.onrender.com`

## Local Run
```bash
cd "Chulha Chawki-Ecommerce Food Delivery Web/Chulha Chawki-Ecommerce Food Delivery Web"
npm install
node server.js
```
Open: http://localhost:3000
