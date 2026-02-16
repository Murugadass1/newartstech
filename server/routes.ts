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
        console.log("Attempting to send email via Resend to artstechnologia@gmail.com...");
        try {
          const { data, error } = await resend.emails.send({
            from: "ARTS Tech <onboarding@resend.dev>",
            to: "murugadass200304@gmail.com",
            subject: `New Message from ${input.name}`,
            replyTo: input.email,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h2 style="color: #7c3aed; border-bottom: 2px solid #7c3aed; padding-bottom: 10px; margin-bottom: 20px;">New Website Message</h2>
                
                <div style="margin-bottom: 25px;">
                  <p style="margin: 5px 0;"><strong>Sender Name:</strong> ${input.name}</p>
                  <p style="margin: 5px 0;"><strong>Sender Email:</strong> ${input.email}</p>
                  <p style="margin: 5px 0;"><strong>Phone Number:</strong> ${input.phone || 'Not provided'}</p>
                  <p style="margin: 5px 0;"><strong>Requested Service:</strong> ${input.service}</p>
                </div>

                <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 4px solid #7c3aed;">
                  <p style="margin: 0; font-weight: bold; color: #444; margin-bottom: 10px;">Message Content:</p>
                  <p style="margin: 0; white-space: pre-wrap; color: #555; line-height: 1.6;">${input.message}</p>
                </div>

                <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #eee; font-size: 12px; color: #888; text-align: center;">
                  <p>This message was sent via the contact form on the ARTS Tech website.</p>
                </div>
              </div>
            `,
          });
          
          if (error) {
            console.error("Resend API Error Detail:", JSON.stringify(error, null, 2));
          } else {
            console.log("Email successfully dispatched to Resend. ID:", data?.id);
          }
        } catch (emailError) {
          console.error("Critical error during Resend attempt:", emailError);
        }
      } else {
        console.warn("RESEND_API_KEY is missing. Email skipped.");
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
