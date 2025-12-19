// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { OAuth2Client } from "google-auth-library";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// app.post("/api/auth/google", async (req, res) => {
//   try {
//     const { token } = req.body;
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();
//     res.status(200).json(payload);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ error: "Invalid token" });
//   }
// });

// app.listen(5000, () => console.log("Backend running on http://localhost:5000"));

// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const { OAuth2Client } = require("google-auth-library");

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// app.post("/api/auth/google", async (req, res) => {
//   try {
//     const { token } = req.body;
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();
//     res.status(200).json(payload);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ error: "Invalid token" });
//   }
// });

// app.listen(5000, () => console.log("Backend running on http://localhost:5000"));

// // ---------------- DASHBOARD OVERVIEW API ----------------
// app.get("/api/dashboard/overview", (req, res) => {
//   const dashboardData = {
//     summary: {
//       monthlySpend: 40625,
//       activeSubscriptions: 14,
//       upcomingBills: 9,
//       savings: 214,
//     },

//     categorySpend: [
//       { label: "Rent", value: 4000 },
//       { label: "Food", value: 3500 },
//       { label: "Entertainment", value: 2800 },
//       { label: "Misc", value: 1900 },
//     ],

//     monthlyTrends: {
//       categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
//       series: [
//         { name: "Rent", data: [4000, 4500, 4200, 4100, 4300, 3900, 4000, 4400, 4200] },
//         { name: "Food", data: [3500, 3600, 3300, 3600, 3400, 3700, 3200, 3900, 3200] },
//         { name: "Entertainment", data: [2800, 3000, 2900, 3200, 3100, 2900, 3000, 3400, 3200] },
//         { name: "Misc", data: [1900, 2200, 2500, 2100, 2000, 2500, 2300, 2400, 250] },
//       ],
//     },

//     // 🔥 NEW: Savings Per Month
//     savingsPerMonth: {
//       categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
//       series: [
//         {
//           name: "Savings",
//           data: [300, 190, 150, 120, 210, 190, 250, 280],
//         },
//       ],
//     },

//     // 🔥 NEW: Subscription Detection
//     subscriptionDetection: {
//       categories: [
//         "Entertainment",
//         "Music",
//         "Productivity",
//         "Utilities",
//         "Shopping",
//         "Education",
//       ],
//       series: [
//         { name: "Last Month", data: [65, 50, 40, 70, 45, 30] },
//         { name: "This Month", data: [75, 60, 55, 80, 55, 40] },
//       ],
//     },
//   };

//   res.json(dashboardData);
// });

// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const mongoose = require('mongoose');

// const subscriptionRoutes = require('./routes/subscriptions');

// dotenv.config();
// const app = express();

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log('✅ MongoDB connected successfully');
//   })
//   .catch((err) => {
//     console.error('❌ MongoDB connection error:', err);
//   });

// app.use(cors());
// app.use(express.json());

// app.use('/api/subscriptions', subscriptionRoutes);

// app.post('/api/subscriptions', async (req, res) => {
//   try {
//     const sub = await Subscription.create(req.body);
//     res.status(201).json(sub);
//   } catch (err) {
//     console.error('❌ Mongo error:', err.message);
//     res.status(400).json({ error: err.message });
//   }
//   try {
//     const subscription = req.body;

//     const result = await db.collection('subscriptions').insertOne(subscription);

//     res.status(201).json({
//       _id: result.insertedId,
//       ...subscription,
//     });
//   } catch (error) {
//     console.error('Failed to save subscription', error);
//     res.status(500).json({ error: 'Failed to save subscription' });
//   }
// });

// app.delete('/api/subscriptions/:id', async (req, res) => {
//   try {
//     const { id } = req.params;

//     await Subscription.findByIdAndDelete(id);

//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to delete subscription' });
//   }
// });



// app.get('/api/subscriptions', async (req, res) => {
//   const subs = await Subscription.find();

//   res.json(
//     subs.map((s) => ({
//       id: s._id.toString(),   // 🔥 REQUIRED
//       name: s.name,
//       company: s.company,
//       role: s.role,
//       status: s.status,
//       isVerified: s.isVerified,
//       avatarUrl: s.avatarUrl,
//     }))
//   );
// });

// // UPDATE subscription
// app.put('/api/subscriptions/:id', async (req, res) => {
//   try {
//     const { id } = req.params;

//     const updated = await Subscription.findByIdAndUpdate(
//       id,
//       req.body,
//       { new: true }
//     );

//     if (!updated) {
//       return res.status(404).json({ message: 'Subscription not found' });
//     }

//     res.json(updated);
//   } catch (error) {
//     console.error('Update failed:', error);
//     res.status(500).json({ message: 'Failed to update subscription' });
//   }
// });

// // ---------------- DASHBOARD OVERVIEW API ----------------

// app.get('/api/dashboard/overview', (req, res) => {
//   res.json({
//     summary: {
//       monthlySpend: 40625,
//       activeSubscriptions: 14,
//       upcomingBills: 9,
//       savings: 214,
//     },

//     summaryCharts: {
//       monthlySpend: {
//         categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
//         series: [22, 18, 35, 50, 67, 55, 48, 30],
//       },
//       activeSubscriptions: {
//         categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
//         series: [11, 12, 15, 18, 13, 12, 14, 9],
//       },
//       upcomingBills: {
//         categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
//         series: [1200, 900, 700, 580, 900, 750, 1050, 1100],
//       },
//       savings: {
//         categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
//         series: [300, 190, 150, 120, 210, 190, 250, 280],
//       },
//     },

//     categorySpend: [
//       { label: 'Rent', value: 4000 },
//       { label: 'Food', value: 3500 },
//       { label: 'Entertainment', value: 2800 },
//       { label: 'Misc', value: 1900 },
//     ],

//     monthlyTrends: {
//       categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
//       series: [
//         { name: 'Rent', data: [4000, 4500, 4200, 4100, 4300, 3900, 4000, 4400, 4200] },
//         { name: 'Food', data: [3500, 3600, 3300, 3600, 3400, 3700, 3200, 3900, 3200] },
//         { name: 'Entertainment', data: [2800, 3000, 2900, 3200, 3100, 2900, 3000, 3400, 3200] },
//         { name: 'Misc', data: [1900, 2200, 2500, 2100, 2000, 2500, 2300, 2400, 2500] },
//       ],
//     },

//     savingsPerMonth: {
//       categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
//       series: [{ name: 'Savings Percentage', data: [33, 42, 37, 29, 25, 35, 28, 31] }],
//     },

//     subscriptionDetection: {
//       categories: ['Entertainment', 'Music', 'Productivity', 'Utilities', 'Shopping', 'Education'],
//       series: [
//         { name: 'Last Month', data: [65, 50, 40, 70, 45, 30] },
//         { name: 'This Month', data: [75, 60, 55, 80, 55, 40] },
//         { name: 'Projected', data: [85, 65, 60, 90, 65, 50] },
//       ],
//     },
//   });
// });

// app.listen(5000, () => {
//   console.log('✅ Backend running at http://localhost:5000');
// });

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const Subscription = require('./models/Subscription');
const subscriptionRoutes = require('./routes/subscriptions');

dotenv.config();
const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors());
app.use(express.json());

// ---------------- MONGODB ----------------
mongoose
  .connect(process.env.MONGO_URL || process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// ---------------- ROUTES ----------------
app.use('/api/subscriptions', subscriptionRoutes);

// ---------------- DASHBOARD OVERVIEW (DYNAMIC) ----------------
app.get('/api/dashboard/overview', async (req, res) => {
  try {
    const subscriptions = await Subscription.find();

    // -------- SUMMARY --------
    const activeSubscriptions = subscriptions.length;

    // -------- CATEGORY COUNT --------
    const categoryMap = {};
    subscriptions.forEach((s) => {
      const category = s.role || 'Other';
      categoryMap[category] = (categoryMap[category] || 0) + 1;
    });

    const categorySpend = Object.entries(categoryMap).map(
      ([label, value]) => ({ label, value })
    );

    // -------- MINI CHARTS (last 8 entries simulation) --------
    const last8 = subscriptions.slice(-8);

    const miniSeries = last8.map((_, index) => index + 1);

    // -------- RESPONSE --------
    res.json({
      summary: {
        monthlySpend: activeSubscriptions * 499, // example logic
        activeSubscriptions,
        upcomingBills: activeSubscriptions,
        savings: activeSubscriptions * 20,
      },

      summaryCharts: {
        monthlySpend: {
          categories: miniSeries,
          series: miniSeries.map(() => Math.floor(Math.random() * 80)),
        },
        activeSubscriptions: {
          categories: miniSeries,
          series: miniSeries.map(() => activeSubscriptions),
        },
        upcomingBills: {
          categories: miniSeries,
          series: miniSeries.map(() => Math.floor(Math.random() * 1200)),
        },
        savings: {
          categories: miniSeries,
          series: miniSeries.map(() => Math.floor(Math.random() * 300)),
        },
      },

      categorySpend,

      monthlyTrends: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        series: Object.keys(categoryMap).map((cat) => ({
          name: cat,
          data: Array(6)
            .fill(0)
            .map(() => Math.floor(Math.random() * 5000)),
        })),
      },

      savingsPerMonth: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        series: [
          {
            name: 'Savings %',
            data: Array(6)
              .fill(0)
              .map(() => Math.floor(Math.random() * 50)),
          },
        ],
      },

      subscriptionDetection: {
        categories: Object.keys(categoryMap),
        series: [
          {
            name: 'Detected',
            data: Object.values(categoryMap),
          },
        ],
      },
    });
  } catch (err) {
    console.error('❌ Dashboard error:', err);
    res.status(500).json({ error: 'Failed to load dashboard data' });
  }
});

// ---------------- SERVER ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
