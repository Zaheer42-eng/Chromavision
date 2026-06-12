import express from "express";
import path from "path";
import cors from "cors";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  const notificationEmail = process.env.NOTIFICATION_EMAIL || "zahirkhan4253@gmail.com";

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post("/api/lead", async (req, res) => {
    try {
      const { firstName, lastName, mobile, address } = req.body;

      console.log("New Lead Received:", { firstName, lastName, mobile, address });

      const apiKey = process.env.RESEND_API_KEY;
      if (apiKey) {
        const resend = new Resend(apiKey);
        const { data, error } = await resend.emails.send({
          from: "Acme <onboarding@resend.dev>",
          to: [notificationEmail],
          subject: "New Site Visit Request - LuxPaint",
          html: `
            <div style="font-family: serif; padding: 40px; background-color: #fcfcf9; color: #1a1a1a;">
              <h2 style="color: #6366f1; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">New Consultation Request</h2>
              <div style="margin-top: 20px; background: white; padding: 30px; border-radius: 20px; shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <p><strong>Customer Name:</strong> ${firstName} ${lastName}</p>
                <p><strong>Mobile Number:</strong> ${mobile}</p>
                <p><strong>Address:</strong> ${address}</p>
              </div>
              <p style="margin-top: 20px; font-size: 12px; color: #666;">This is an automated notification from your website.</p>
            </div>
          `,
        });

        if (error) {
          console.error("Resend Error:", error);
          // Return success to the client so the customer's request is not blocked
          // while logging the error for the administrator.
          return res.json({
            success: true,
            warning: "Lead received, but email notification failed: " + error.message,
            message: "Lead successfully submitted."
          });
        }

        console.log("Email sent successfully:", data);
      } else {
        console.warn("RESEND_API_KEY not found in environment variables. Skipping email sending.");
      }

      res.json({ 
        success: true, 
        message: "Lead successfully submitted." 
      });
    } catch (err) {
      console.error("Server Error:", err);
      res.status(500).json({ success: false, error: "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
