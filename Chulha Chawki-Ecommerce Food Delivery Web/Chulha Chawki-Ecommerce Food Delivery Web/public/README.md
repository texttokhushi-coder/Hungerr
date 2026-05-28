# HUNGER - Food Delivery Website 🍔

## Render pe Deploy kaise karein

### Step 1: MongoDB Atlas Setup
1. [mongodb.com/atlas](https://www.mongodb.com/atlas) pe free account banao
2. New Cluster banao (Free tier)
3. Database User banao (username + password yaad rakho)
4. Network Access → `0.0.0.0/0` allow karo
5. Connect → Drivers → Connection string copy karo

### Step 2: Render Deploy
1. [render.com](https://render.com) pe account banao
2. **New Web Service** → GitHub repo connect karo
3. Settings:
   - **Root Directory:** `Chulha Chawki-Ecommerce Food Delivery Web/Chulha Chawki-Ecommerce Food Delivery Web`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. **Environment Variables** add karo:
   - `MONGODB_URI` = MongoDB Atlas connection string
   - `JWT_SECRET` = koi bhi random strong string (e.g. `hunger@secret#2024`)
   - `NODE_ENV` = `production`
5. **Deploy** karo!

## Local Run
```bash
npm install 
node server.js
```
Open: http://localhost:3000
