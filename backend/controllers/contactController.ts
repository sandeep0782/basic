// controllers/contactController.ts
import { Request, Response } from "express";
import Contact from "../models/Contact";
import { parsePhoneNumber } from "libphonenumber-js";

export const syncContacts = async (req: Request, res: Response) => {
  try {
    const { userId, contacts, consent } = req.body;

    if (!userId || !contacts?.length || !consent) {
      return res.status(400).json({
        success: false,
        message: "Missing userId, contacts, or consent",
      });
    }

    const bulkOps = [];
    const globalOps = [];

    for (const c of contacts) {
      if (!c.phoneNumber) continue;

      const parsed = parsePhoneNumber(c.phoneNumber, "IN");
      if (!parsed) continue;

      const normalizedNumber = parsed.number; // +919876543210

      bulkOps.push({
        updateOne: {
          filter: { userId, phoneNumber: normalizedNumber },
          update: {
            $setOnInsert: {
              name: c.name || "",
              userId,
              phoneNumber: normalizedNumber,
              createdAt: new Date(),
            },
          },
          upsert: true,
        },
      });

      globalOps.push({
        updateOne: {
          filter: { phoneNumber: normalizedNumber },
          update: {
            $inc: { saveCount: 1 },
            $addToSet: { names: c.name || "" },
            $set: { lastUpdated: new Date() },
          },
          upsert: true,
        },
      });
    }

    if (bulkOps.length) await Contact.bulkWrite(bulkOps);

    res.json({ success: true, message: "Contacts synced successfully" });
  } catch (err: any) {
    console.error("syncContacts error:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
