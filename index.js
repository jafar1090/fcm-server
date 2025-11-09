import admin from "firebase-admin";
import axios from "axios";

import serviceAccount from "./serviceAccountKey.json" assert { type: "json" };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export async function sendPush(toToken, title, body, data = {}) {
  const message = {
    token: toToken,
    notification: { title, body },
    data,
  };

  try {
    await admin.messaging().send(message);
    console.log("✅ notification sent");
  } catch (err) {
    console.log("❌ error sending notification", err);
  }
}
