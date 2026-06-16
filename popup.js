const summarizeBtn =
    document.getElementById("summarize");

const copyBtn =
    document.getElementById("copy-btn");

const result =
    document.getElementById("result");

async function summarizeText(
    text,
    apiKey,
    type
){

    let prompt =
        `Give a ${type} summary of:\n\n${text}`;

    const response =
        await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    contents:[
                        {
                            parts:[
                                {
                                    text:prompt
                                }
                            ]
                        }
                    ]
                })
            }
        );

    const data =
        await response.json();

    return data.candidates[0]
        .content.parts[0].text;
}

summarizeBtn.addEventListener(
    "click",
    () => {

        result.textContent =
            "Extracting article...";

        chrome.tabs.query(
            {
                active:true,
                currentWindow:true
            },

            ([tab]) => {

                chrome.tabs.sendMessage(
                    tab.id,
                    {
                        type:
                        "GET_ARTICLE_TEXT"
                    },

                    async (response) => {

                        if(
                            !response ||
                            !response.text
                        ){
                            result.textContent =
                                "No article text found.";
                            return;
                        }

                        chrome.storage.sync.get(
                            ["apiKey"],

                            async ({apiKey}) => {

                                if(!apiKey){

                                    result.textContent =
                                        "Add Gemini API key in Settings.";

                                    return;
                                }

                                const type =
                                    document
                                    .getElementById(
                                        "summary-type"
                                    )
                                    .value;

                                result.textContent =
                                    "Generating summary...";

                                try{

                                    const summary =
                                        await summarizeText(
                                            response.text,
                                            apiKey,
                                            type
                                        );

                                    result.textContent =
                                        summary;
                                }
                                catch(err){

                                    result.textContent =
                                        "Error generating summary.";
                                }
                            }
                        );
                    }
                );
            }
        );
    }
);

copyBtn.addEventListener(
    "click",
    () => {

        navigator.clipboard.writeText(
            result.textContent
        );
    }
);