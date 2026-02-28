// controllers/contactController.ts
import { Request, Response } from "express";
import Contact from "../models/Contact";

/**
 * Sync all contacts for a user silently.
 * @body userId: string
 * @body contacts: Array<{ phoneNumber: string, name?: string }>
 */
export const syncContacts = async (req: Request, res: Response) => {
  try {
    const { userId, contacts } = req.body;

    if (!userId || !contacts || !contacts.length) {
      return res
        .status(400)
        .json({ success: false, message: "Missing userId or contacts array" });
    }

    // Prepare bulk operations to avoid duplicates
    const bulkOps = contacts.map(
      (c: { phoneNumber: string; name?: string }) => ({
        updateOne: {
          filter: { userId, phoneNumber: c.phoneNumber },
          update: {
            $setOnInsert: {
              name: c.name || "",
              userId,
              phoneNumber: c.phoneNumber,
            },
          },
          upsert: true,
        },
      }),
    );

    // Perform bulk write (insert new or skip existing)
    await Contact.bulkWrite(bulkOps);

    res.json({ success: true, message: "Contacts synced successfully" });
  } catch (error: any) {
    console.error("Sync contacts error:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

/**
 * Optional: Get all contacts for a user
 * @query userId: string
 */
export const getContacts = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;
    if (!userId)
      return res
        .status(400)
        .json({ success: false, message: "Missing userId" });

    const contacts = await Contact.find({ userId });
    res.json({ success: true, data: contacts });
  } catch (error: any) {
    console.error("Get contacts error:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
