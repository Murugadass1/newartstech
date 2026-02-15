import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const created = await storage.createContactMessage(input);

      if (resend) {
        try {
          const { data, error } = await resend.emails.send({
            from: "ARTS Tech <onboarding@resend.dev>",
            to: "artstechnologia@gmail.com",
            subject: `New Contact Message from ${input.name}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h2 style="color: #333; border-bottom: 2px solid #7c3aed; padding-bottom: 10px;">New Message from Website</h2>
                <div style="margin-top: 20px;">
                  <p><strong>Name:</strong> ${input.name}</p>
                  <p><strong>Email:</strong> ${input.email}</p>
                  <p><strong>Phone:</strong> ${input.phone}</p>
                  <p><strong>Service:</strong> ${input.service}</p>
                  <p style="margin-top: 20px;"><strong>Message:</strong></p>
                  <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; color: #555;">
                    ${input.message.replace(/\n/g, '<br/>')}
                  </div>
                </div>
                <p style="margin-top: 30px; font-size: 12px; color: #999;">Sent from ARTS Tech Contact Form</p>
              </div>
            `,
          });
          
          if (error) {
            console.error("Resend API error:", error);
          } else {
            console.log("Email sent successfully:", data?.id);
          }
        } catch (emailError) {
          console.error("Failed to send email:", emailError);
        }
      }

      return res.status(201).json(created);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0]?.message ?? "Invalid request",
          field: err.errors[0]?.path?.join("."),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
