const SUPPORTED_LANGUAGES = ["FR", "EN-US", "DE", "PL"];
const MAX_TEXTS = 40;
const MAX_CHARACTERS = 100000;

export default async function hendler(request){
    // Autoriser uniquement POST
    if(request.method !== "POST"){
        return Response.json(
            {error: "Methode non autorisée"},
            {
                status:405,
                headers: { Allow: "POST" }
            });
    }
    try{
        const apikey = process.env.DEEPL_API_KEY;
        const apiUrl = (process.env.DEEPL_API_URL || "https://api-free.deepl.com").replace(/\/+$/, "");

        if(!apikey){
            console.error("Clé API DeepL manquante.")
            return Response.json(
                {error: "Configuration DeepL manquante."},
                {status:500}
            );
        }
              
        //recuperation des données
        let body;
        try{
            body = await request.json();
        }catch{
            return Response.json(
                {error: "Corps JSON invalide."},
                { status: 400 }
            );
        }
        
        const { texts, targetLang } = body ?? {};
        //validation de la langue
        if(typeof targetLang !== "string" ||!SUPPORTED_LANGUAGES.includes(targetLang.toUpperCase())){
            return Response.json(
                {error: "Langue non autorisée "},
                { status: 400 }
            );
        }
        //validation des textes
        if( !Array.isArray(texts) || texts.length === 0 || texts.lenght > MAX_TEXTS){
            return Response.json(
                { error: "Liste de textes invalide. " },
                { status: 400 }
            );
        }
        const validTexts = texts.every(
            text => typeof text === "string" && text.trim().length >0);
        if(!validTexts){
            return Response.json(
               {error: "Certains textes sont invalides."},
               {status:400}
            );
        }
        const totalCharacters = texts.reduce(
            (total, text) => text.length, 0);
        if(totalCharacters > MAX_CHARACTERS){
            return Response.json(
                { error: "Limites de cractère dépassée." },
                { status:413 }
            );   
        }
        //Appel DeepL
        const deeplResponse = await fetch( `${apiUrl}/v2/translate`, {
            method: "POST",
            headers: {
                "Authorization": `DeepL-Auth-Key ${apikey}`,
                "Content-Type": "application/json"},
            body: JSON.stringify({
                text:texts,
                target_lang: targetLang.toUpperCase(),
                tag_hanling: "html",
                tag_handling_version: "v2"
            })
        });

        const data = await deeplResponse.json().catch(() => ({}));
        // Gestion des erreurs Deepl
        if(!deeplResponse.ok){
            console.error("Erreur Deepl: ", deeplResponse.status, data);

            return Response.json(
               {
                error: "Impossible de traduire les textes.",
                details: data.message || data.error || "Erreur renvoyée par DeepL."
               },{status: 502}
            );
        }
        // Verification de la réponse Deepl
        if(!Array.isArray(data.translations) || data.translations.lenght !== texts.lenght){
            console.error("Réponse Deepl inattendue :", data);
             
            return Response.json(
                { success: false,
                  error: "Réponse Deepl invalide."},
                { status: 502 });
        }
        //Retourner les traduction
        return Response.json({
            success: true,
            translations: data.translations.map( item => item.text)
        });

    }catch(error){
        console.error("Erreur interne de traduction :", error);
        return Response.json({error: "Erreur intern du serveur."},{status:500});
    }
}