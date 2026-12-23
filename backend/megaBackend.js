const express=require("express");

const dotenv=require("dotenv");
dotenv.config();

const app=express();

const PORT=process.env.PORT || 4000;

const fileUpload=require("express-fileupload");
app.use(
    fileUpload({
        useTempFiles:true,
        tempFileDir:"/tmp/",
        limits: { fileSize: 500 * 1024 * 1024 },
        abortOnLimit: true,
    })
)

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const cookieParser=require("cookie-parser");
app.use(cookieParser());

const cors = require("cors");
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://studydesk-black.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const { cloudinaryConnect } = require("./MegaBackend/config/cloudinary")
cloudinaryConnect();

const userRoutes=require("./MegaBackend/routes/user")
const profileRoutes=require("./MegaBackend/routes/profile")
const paymentRoutes=require("./MegaBackend/routes/payment")
const courseRoutes=require("./MegaBackend/routes/course")
const updateOtpRoutes=require("./MegaBackend/routes/updateOtp")
const contactRoute = require("./MegaBackend/routes/contact");
const adminRoutes = require("./MegaBackend/routes/adminRoutes");

app.use("/auth",userRoutes);
app.use("/profile",profileRoutes);
app.use("/course",courseRoutes);
app.use("/payment",paymentRoutes);
app.use("/updateOtp",updateOtpRoutes);
app.use("/contact", contactRoute);
app.use("/admin", adminRoutes);

app.get("/",(req,res)=>{
    return res.json({
        success:true,
        message:"Your server is running...."
    })
})

async function startServer() {
  const database = require("./MegaBackend/config/database");

  try {
    await database.connect();
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`App is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start:", error.message);
    process.exit(1);
  }
}

startServer();
