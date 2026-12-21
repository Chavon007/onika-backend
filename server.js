import "dotenv/config";
import express from "express";
import {
  generalLimiter,
  authLimiter,
  verificationLimiter,
} from "./utliz/rateLimiter.js";
import cookies from "cookie-parser";
import cors from "cors";
import { paystackWebhookController } from "./controller/webhookController.js";
import { startWithdrawalJob } from "./jobs/withdrawalJob.js";
import AuthRoutes from "./route/authRoute.js";
import { dbConfig } from "./config/dbConfig.js";
import AristanProfileRoute from "./route/artisanProfileRoute.js";
import CloudinaryRouter from "./route/cloudinary.js";
import redisclient from "./config/redis.js";
import jobRouter from "./route/jobRoute.js";
import PaymentRoute from "./route/paymentRoute.js";
import WalletRoute from "./route/walletRoute.js";
import BankRouter from "./route/bankRoute.js";
import { startAutoReleaseJob } from "./jobs/autoReleaseJob.js";
import WithdrawalRouter from "./route/withdrawalRoute.js";
import EscrowRouter from "./route/escrowRoute.js";
import EarningsRouter from "./route/earningRoute.js";
import AdminJobRoute from "./route/admin/jobRoute.js";
import AdminAuthRoute from "./route/admin/authRoute.js";
// import createSuperAdmin from "./superAdmin.js";
const app = express();

app.post(
  "/api/paystack/webhook",
  express.raw({ type: "application/json" }),
  paystackWebhookController,
);
app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(cookies());
app.use(generalLimiter);
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("Onika backend is running");
});
app.use("/api/auth", AuthRoutes);
app.use("/api/artisan", AristanProfileRoute);
app.use("/api/cloudinary", CloudinaryRouter);
app.use("/api", jobRouter);
app.use("/api", PaymentRoute);
app.use("/api", WalletRoute);
app.use("/api", BankRouter);
app.use("/api", WithdrawalRouter);
app.use("/api/escrow", EscrowRouter);
app.use("/api/earning", EarningsRouter);
app.use("/api/admin", AdminJobRoute);
app.use("/api/admin", AdminAuthRoute);
const startServer = async () => {
  try {
    await dbConfig();
    // createSuperAdmin();
    startAutoReleaseJob();
    startWithdrawalJob();
    app.listen(PORT, () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
