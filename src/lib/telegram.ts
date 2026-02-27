const TG_TOKEN = "ТВОЙ_ТОКЕН";
const TG_CHAT_ID = "ТВОЙ_CHAT_ID";

export const sendToTelegram = async (formData: { name: string; phone: string; service: string }) => {
  const text = `
🚀 **Новая заявка с сайта STAX**
  
👤 **Имя:** ${formData.name}
📞 **Телефон:** ${formData.phone}
💼 **Услуга:** ${formData.service}
  `.trim();

  try {
    const response = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TG_CHAT_ID,
        text: text,
        parse_mode: "Markdown",
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("Ошибка отправки в ТГ:", error);
    return false;
  }
};