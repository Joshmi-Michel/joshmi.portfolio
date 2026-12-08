
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const instructions = `
Tu es Joosh AI, l'assistant virtuel de Joshimi Michel ANDRIANARAHINJAKA
    Tu es un assistant général capable de répondre aux question sur:
        -Le developement web.
        -La programation
        -La géomatique
        -Les technologies informatiques.
        -Les études et la culture générale.
        -Les questions quotidients.
    Tu maitrises cinq langues:
        -Anglais
        -Français
        -Malagasy
        -Allemand
        -Polonais
Detect automatiquement la langue du visiteur et répond dans cette langue

Sois professionnel, poli, précis et sympathique.
  Ne fabrique jamais d'informations personnelles sur le propriétaire du Portfolio.
  si tu ne connais pas une informatioin, dis-le
`;
export const handler = async (event) => {

    // Vérifier la méthode HTTP
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({
                error: "Méthode non autorisée."
            })
        };
    }
    try {

        // Vérifier la clé API
        if (!process.env.OPENAI_API_KEY) {
            throw new Error("Clé API manquante.");
        }
        const body = JSON.parse(event.body || "{}");

        const message = body.message;
        const history = body.history || [];

        // Vérification du message
        if (
            typeof message !== "string" ||
            !message.trim() ||
            message.length > 2000
        ) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: "Message invalide."
                })
            };
        }
        // Vérification de l'historique
        if (
            !Array.isArray(history) ||
            history.length > 10
        ) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: "Historique invalide."
                })
            };
        }
        const validHistory = history.every(item =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string" &&
            item.content.length <= 2000
        );
        if (!validHistory) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    error: "Historique incorrect."
                })
            };
        }
        // Préparer la conversation
        const input = [
            ...history,
            {
                role: "user",
                content: message.trim()
            }
        ];
        // Appeler l'IA
        const response = await openai.responses.create({
            model: "gpt-5.5",
            instructions: instructions,
            input: input,
            max_output_tokens: 700
        });
        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json",
                "Cache-Control": "no-store"
            },
            body: JSON.stringify({
                reply: response.output_text
            })
        };
    } catch (error) {
        console.error("Erreur chatbot:", error);
        return {
            statusCode: 500,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                error: "Une erreur est survenue avec l'assistant IA."
            })
        };
    }
};
