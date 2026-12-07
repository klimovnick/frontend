async function sendData() {
    const text = document.getElementById("text").value;
    const status = document.getElementById("status");

    if (!text.trim()) {
        status.textContent = "Введите текст";
        return;
    }

    try {
        const response = await fetch("/api/send", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text: text })
        });

        const result = await response.json();
        status.textContent = result.message;
    } catch (error) {
        status.textContent = "Ошибка соединения с сервером";
        console.error(error);
    }
}

async function getData() {
    const resultField = document.getElementById("result");

    try {
        const response = await fetch("/api/data");
        const result = await response.json();
        resultField.value = result.data;
    } catch (error) {
        resultField.value = "Ошибка получения данных";
        console.error(error);
    }
}
