const axios = require("axios");

const submitLead = async (req, res) => {
  const { firstName, lastName, phone, formType, ...otherDetails } = req.body;

  if (!firstName || !lastName || !phone) {
    return res
      .status(400)
      .json({
        success: false,
        message: "First name, Last name, and phone are required.",
      });
  }

  try {
    const fullName = `${firstName} ${lastName}`;

    let messageText = `🚨 <b>New ${formType || "Website"} Lead!</b>\n\n`;
    messageText += `<b>Name:</b> ${fullName}\n`;
    messageText += `<b>Phone:</b> ${phone}\n\n`;
    messageText += `<b>--- Details ---</b>\n`;

    // 1. Map of fields allowed for each form type
    const allowedFields = {
      Flight: [
        "flightType",
        "flightCategory",
        "cabinClass",
        "departureCity",
        "destination",
        "travelDate",
        "returnDate",
        "passengers",
      ],
      Train: [
        "departureCity",
        "destination",
        "travelDate",
        "trainClass",
        "trainQuota",
        "isTatkal",
      ],
      Bus: ["departureCity", "destination", "travelDate", "busType"],
      Hotel: ["city", "checkIn", "checkOut", "rooms", "adults", "children"],
      Passport: ["passportType", "isTatkal"], // ✅ isTatkal is allowed here
      UmrahHajj: ["packageInterest", "travelMonth", "persons"],
      Packages: ["packageInterest", "travelMonth", "persons"],
    };

    const relevantFields = allowedFields[formType] || [];

    relevantFields.forEach((key) => {
      const value = otherDetails[key];

      if (value && value.toString().trim() !== "") {
        // ✅ 2. THE FIX: Change "isTatkal" label to "Urgency"
        let label;
        if (key === "isTatkal") {
          label = "Urgency";
        } else {
          // Standard formatting for other keys (e.g. departureCity -> Departure City)
          label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase());
        }

        messageText += `<b>${label}:</b> ${value}\n`;
      }
    });

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const payload = {
      chat_id: chatId,
      text: messageText,
      parse_mode: "HTML",
    };

    await axios.post(telegramUrl, payload);

    res.status(200).json({ success: true, message: "Lead sent successfully." });
  } catch (error) {
    console.error(
      "Error sending Telegram message:",
      error.response?.data || error.message,
    );
    res
      .status(500)
      .json({ success: false, message: "Failed to send notification." });
  }
};

module.exports = { submitLead };
