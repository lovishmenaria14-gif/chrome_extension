const apiKeyInput =
    document.getElementById(
        "api-key"
    );

const saveButton =
    document.getElementById(
        "save-button"
    );

const successMessage =
    document.getElementById(
        "success-message"
    );

chrome.storage.sync.get(
    ["apiKey"],
    (data) => {

        if(data.apiKey){

            apiKeyInput.value =
                data.apiKey;
        }
    }
);

saveButton.addEventListener(
    "click",
    () => {

        chrome.storage.sync.set(
            {
                apiKey:
                apiKeyInput.value
            },

            () => {

                successMessage.style.display =
                    "block";

                setTimeout(
                    () => {
                        successMessage.style.display =
                            "none";
                    },
                    2000
                );
            }
        );
    }
);